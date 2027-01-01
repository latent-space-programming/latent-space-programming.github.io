(() => {
  'use strict';

  // Each stage has a diagram symbol, a visible label and a short explanation.
  const skills = {
    pairs: [
      'In ESMFold2, each pair of positions in a protein sequence has its own list of learned features.',
      ['grid', 'Pair features', 'Each row and column corresponds to a position in the same amino acid sequence. Their intersection holds a feature vector for that pair.'],
      ['adjust', 'Edit features', 'For the closed form of CD73, Astra edited these vectors in two layers of the folding trunk. The sequence and model weights stayed fixed.'],
      ['frames', 'Prediction', 'ESMFold2 used the updated features to predict a 3D structure. The starting prediction already matched the closed form closely. Its TM-score went from 0.921 to 0.911 with the edit.']
    ],
    planning: [
      'A physical constraint, such as a change in thrust, gives the program a target for each frame.',
      ['track', 'Track motion', 'Measure where the object is in successive frames. Account for camera motion so a pan does not look like acceleration.'],
      ['path', 'Plan a path', 'Change one quantity, such as the direction of thrust. Use the estimated forces to calculate a new path.'],
      ['shift', 'Guide features', 'Project the path back into the camera view. Move the object’s features to those positions before generating the surrounding motion.']
    ],
    transport: [
      'To change the viewpoint, the program moves features by different amounts depending on their depth.',
      ['encoder', 'VAE encoder', 'The encoder converts frames into features. The program can intercept them before the model compresses several frames into one latent.'],
      ['shift', 'Move features', 'During an orbit, keep the skater centered and shift the background behind him. The skater’s pose comes from the original shot.'],
      ['grid', 'Latents', 'The encoder compresses the shifted features. A program can also copy or retime cells directly in a video or audio latent.'],
      ['decoder', 'VAE decoder', 'Decode the result to see which surfaces are now visible. A separate denoising step can fill gaps in the new view.']
    ],
    denoising: [
      'The program asks the model to regenerate one region or time interval in the context of the original clip.',
      ['mask', 'Select patches', 'Mark the affected positions in space and time. The mask can follow a moving object or cover a few frames around a contact.'],
      ['noise', 'Add noise', 'Mix noise into the selected latents. A stronger reset gives the model more freedom to replace the existing content.'],
      ['dit', 'Denoise', 'At each sampling step, keep the new prediction inside the mask and anchor the surrounding region to the source.'],
      ['blend', 'Join the result', 'Blend the updates across the mask boundary so the edited patch meets the original motion smoothly.']
    ],
    attention: [
      'As the hand covers a knight, the DiT can draw on earlier views of that piece.',
      ['tokens', 'Select patches', 'Identify patches showing the knight in the opening and the path it should follow across the board.'],
      ['attention', 'Link the views', 'Increase attention from patches along the move to the earlier patches showing that knight.'],
      ['dit', 'DiT blocks', 'Apply the bias in selected transformer blocks during denoising. The strongest boost follows the planned position of the piece.']
    ],
    refining: [
      'The program measures an error in the rendered frames and uses it to update the latents. Model weights stay fixed.',
      ['grid', 'Latents', 'Start from the current render’s latents. Choose which positions may change, such as those around a moving goalpost.'],
      ['decoder', 'VAE decoder', 'Decode the current latents so the program can measure visible quantities such as an edge position or a change in brightness.'],
      ['error', 'Measure error', 'Compare the decoded edge with the tracked reference across frames. A large mismatch signals where the image has drifted.'],
      ['adjust', 'Update latents', 'Use the gradient through the fixed decoder to adjust the selected latents. Decode again to check whether the mismatch shrank.']
    ],
    reuse: [
      'The model can generate useful material in a separate sample, then use it to guide part of the final sequence.',
      ['frames', 'Sample', 'Generate the missing content separately, such as the pan after the egg burns or a clean piano chord.'],
      ['window', 'Align', 'Select a keyframe or a short span and match it to the scene geometry or the timing of an action.'],
      ['blend', 'Reuse', 'Condition a new segment on the keyframe, or insert the aligned audio latents directly at the chosen instants.']
    ],
    memory: [
      'A saved scene state tells the program what should reappear after the camera looks away.',
      ['state', 'Save state', 'Store facts such as which cup hides the ball, together with a useful frame or a short span of clean latents.'],
      ['swap', 'Update state', 'Apply each swap to the saved cup order while the ball is hidden. The program can track changes that are invisible in the video.'],
      ['context', 'Restore context', 'Use the updated state to choose the right reveal and carry the earlier appearance into the next segment.']
    ]
  };

  const robot = (label, finish) => [label,
    ['joints', 'Joint limits', 'Use the robot’s joint limits and link geometry to project a plausible grip at the new syringe position.'],
    ['encoder', 'VAE encoder', 'Align the recorded gripper and syringe with the new poses. Keep the pickup features as a reference for contact.'],
    ['dit', 'Local denoising', 'Denoise the transition into the recorded movement. Refine the gripper and plunger contact against the projected surfaces.'],
    ['frames', 'Final frames', finish]
  ];
  const chess = (label, branch) => [label,
    ['attention', 'DiT attention', 'In the shared opening, Astra increases attention from patches along each knight’s path to earlier views of that knight.'],
    ['state', 'Board memory', 'As the camera tilts back down, steer attention toward earlier frames of the board. Save the position after the first four moves.'],
    ['shift', 'Move pieces', branch],
    ['adjust', 'Local repair', 'Denoise around the hand and the squares it uncovers. Compare the decoded board with the saved position and refine the affected latents.']
  ];

  const demos = {
    starship: ['Starship',
      ['path', 'Plan flight', 'Estimate acceleration from the footage. Subtract gravity, rotate the inferred thrust 20° to the right, then add gravity back to compute the new path.'],
      ['encoder', 'VAE encoder', 'Shift features of the recorded hull along the projected path. The hull keeps its appearance as the trajectory changes.'],
      ['noise', 'Denoise the plume', 'A moving mask controls how much of each latent update to keep around the exhaust. The sampler anchors the surrounding sky to the earlier render.'],
      ['adjust', 'Refine edges', 'Use the decoded frames to refine the hull’s outline and the boundary between the exhaust and the clouds.']
    ],
    cafeteria: ['The cafeteria catch',
      ['path', 'Predict the impact', 'Use the tray’s motion to predict the apple’s rebound. For the heavier bowl, estimate how far the tray tips when the bowl lands.'],
      ['encoder', 'Guide the motion', 'Shift features in the video encoder to place the moving objects along their predicted paths.'],
      ['dit', 'Refine the edit', 'Denoise the affected regions, including the space the objects leave behind. Keep the surrounding scene anchored to the original video.']
    ],
    cradle: ['Newton’s cradle',
      ['path', 'Plan the swing', 'Estimate the release time and pendulum motion. Calculate the positions of all five spheres between video frames.'],
      ['encoder', 'VAE encoder', 'Move the reflections and threads with the spheres inside the encoder. Reuse generated scenery behind the moving parts.'],
      ['dit', 'Local denoising', 'Use a reference frame to guide the appearance of the moving regions while anchoring the static frame and background.']
    ],
    ice: ['Melting ice',
      ['path','Water level','Estimate the volume of water displaced before and after the stone sinks. Use the difference to predict how far the waterline should fall.'],
      ['dit','Generate the melt','Generate the ice shrinking around the stone. Track the surface and the stone in the decoded frames.'],
      ['encoder','Move features','Align the melting ice in the VAE encoder. Move the exposed stone down through the water and lower the surface separately.'],
      ['adjust','Refine details','Use gradients through the frozen decoder to preserve the stone’s texture and the opening frame.']
    ],
    refraction: ['Refraction',
      ['path','Calculate the bend','Estimate the angle of the incoming beam from the laser. Snell’s law gives an underwater angle of about 20.5° from vertical.'],
      ['frames','Align the beam','Take the light from a generated frame and align it to the two calculated rays. Use that frame to guide a new generation.'],
      ['grid','Time the switch','Keep the scene dark at the start. Use the stable part of the generated beam to switch on the entire path at once.']
    ],
    braking: ['Magnetic braking',
      ['track','Track both pucks','Locate each puck in the first generation and measure how far it moves along the copper.'],
      ['path','Model the drag','Release both pucks together. Add a force opposing the silver puck’s motion to model the effect of currents induced in the copper.'],
      ['encoder','Retime each puck','Move features from the generated frames along the two paths independently in the VAE encoder. Keep the ramp fixed.'],
      ['grid','Keep the ramp still','Combine the two lanes in latent space while preserving the stationary surface outside each path.']
    ],
    kinematics: ['Joint limits',
      ['joints','Read the URDF','Recover the lengths of the robot links and each joint’s range of motion.'],
      ['track','Fit the recording','Align the kinematic chain with the robot in the source video.'],
      ['path','Check the pickup','Check the new grip and wrist poses against the joint limits as the syringe moves.']
    ],
    bty: robot('Black then yellow', 'Fill the right tube with black liquid, then draw yellow liquid for the left tube.'),
    unequal: robot('Unequal amounts', 'Set the black liquid level higher in the right tube than in the left.'),
    equal: robot('Equal amounts', 'Match the liquid levels in both tubes while keeping the gripper motion fixed.'),
    checkmate: chess('White wins', 'Reuse the generated board and arm motion. Move the knight and queen in latent space so White’s queen ends on h5.'),
    trade: chess('Knight exchange', 'Continue from the knight move to e5. Remove the knight on capture and move the d-pawn to e5 for the recapture.'),
    black: chess('Black wins', 'Branch from the shared opening into Black’s mating line. Preserve the positions of pieces temporarily hidden by the hand.'),
    'cups-a': ['Cup and ball · Order A',
      ['swap', 'Track swaps', 'Update the cup order after each exchange. The cup hiding the ball should end on the left.'],
      ['dit', 'Redo one swap', 'Generate a new fourth exchange with a complete contact, slide and stop, using the surrounding sequence for context.'],
      ['blend', 'Replace spans', 'Insert the revised opening, swap and reveal into the latent timeline. Keep the other exchanges intact.']
    ],
    'cups-b': ['Cup and ball · Order B',
      ['swap', 'Track swaps', 'Apply the second swap order to the same starting state. The covered ball now ends on the right.'],
      ['window', 'Align lifts', 'Align sampled lifts with the instants when the two empty cups should clear the table.'],
      ['blend', 'Transfer motion', 'Insert those short stretches of latents into the sequence and restore foreground texture near the reveal.']
    ],
    rainbow: ['Paint a rainbow',
      ['state', 'Save the canvas', 'Keep the mountain and the first painted texture. Reproject and recolor that texture to mark the next band on the canvas.'],
      ['context', 'Overlap clips', 'Carry clean latents between overlapping segments so the brush can leave the canvas and return to the earlier bands.'],
      ['adjust', 'Refine colors', 'Use the decoder to refine the colors in a small region while preserving the brush motion.']
    ],
    house: ['House and sun',
      ['frames', 'Keyframes', 'Save the opening and generated endpoints so each stroke begins with the earlier walls and door in place.'],
      ['dit', 'Redo the roof', 'Resample the roof stroke while holding the adjacent frames fixed as context.'],
      ['blend', 'Rejoin the shot', 'Insert the revised roof segment into the latent sequence and decode it with the rest of the painting.']
    ],
    'egg-cupboard': ['Burnt egg',
      ['state', 'Save the stove', 'Keep a record of the pan and kitchen layout while the cook searches two drawers and a cupboard.'],
      ['frames', 'Make a keyframe', 'Generate a version of the pan with a burnt egg. Use it as a target for what has changed off camera.'],
      ['dit', 'Guide the return', 'Regenerate the return using the earlier kitchen and the new egg as context. Refine the floor locally through the decoder.']
    ],
    'egg-pepper': ['Find pepper',
      ['state', 'Drawer state', 'Keep the existing drawer sequence, with cutlery in the top drawer and pepper below.'],
      ['encoder', 'VAE encoder', 'Move features in the first encoder layer to tighten the framing while keeping the cooking action.'],
      ['decoder', 'VAE decoder', 'Decode the reframed latents directly. The original sequence of drawer openings stays intact.']
    ],
    'egg-salt': ['Season with salt',
      ['context', 'Remember the pan', 'Use earlier views of the pan and egg as sparse references when the camera turns back from the drawer.'],
      ['dit', 'Resample motion', 'Generate a revised seasoning action while retaining the earlier egg and drawer segments.'],
      ['adjust', 'Fit the grains', 'Adjust local latents through the decoder to match the paths of 52 small grains of salt.']
    ],
    ronaldo: ['Ronaldo’s bicycle kick',
      ['path', 'Ball path', 'Keep the original flight until the ball nears the post. Use gravity and contact with the ground to set the bounce and roll.'],
      ['encoder', 'VAE encoder', 'Move the ball’s features onto the new path and use aligned frames to recover the background it leaves behind.'],
      ['dit', 'Local denoising', 'Denoise around the ball and its shadow while keeping nearby latents close to the source video.'],
      ['adjust', 'Refine the goal', 'Compare the decoded goal with the filmed one. Adjust local latents to steady the net as the ball passes the post.']
    ],
    dunk: ['Basketball dunk',
      ['encoder', 'VAE encoder', 'Assign the player, hoop and arena different depths. As the camera orbits, move their features by different amounts.'],
      ['dit', 'Local denoising', 'Generate the parts of the arena newly visible behind the backboard. Keep the player’s motion from the original dunk.'],
      ['shift', 'Separate layers', 'Move the support at its own depth and track the diagonal brace with the post so they stay connected.'],
      ['adjust', 'Match the return', 'Refine the last four frames through the decoder so the camera returns to the broadcast angle.']
    ],
    jogging: ['From jogging to flight',
      ['encoder', 'VAE encoder', 'Encode the original clip so the model can reuse the alley and the handheld camera motion.'],
      ['grid', 'Motion mask', 'Use the runner’s position in the source and the previous attempt to mark the space she needs for takeoff.'],
      ['noise', 'Local noise', 'Start from noise inside the mask. Keep the first latent frame and the background outside the mask clean.'],
      ['dit', 'Denoise', 'Generate the takeoff and flight. At every step, restore source latents outside the moving mask to keep the alley in place.']
    ],
    'tony-hawk': ['Tony Hawk’s 900',
      ['encoder', 'VAE encoder', 'Shift background features for a 32° orbit and a 1.5× zoom. Track the skater separately to keep his pose in frame.'],
      ['noise', 'Re-noise', 'Add noise back to the lighting region. Let the model change more near the lamp and less over the skater.'],
      ['dit', 'DiT attention', 'In 12 DiT blocks, Astra gives the masked patches extra copies of the lighting tokens’ keys and values during the spin.'],
      ['grid', 'Wrist repair', 'Transfer a local difference between two encodings to remove the yellow speck near the hand. The repair changes 290 of 154,560 latent positions.']
    ],
    voice: ['Voice swap',
      ['window', 'Speech interval', 'Locate the phrase to change. Preserve the picture, the opening audio and context around the ending.'],
      ['audio', 'Audio latents', 'Adjust the replacement voice’s timing and tone in the selected audio latents so it follows the same words.'],
      ['wave', 'Decoded speech', 'Decode the new audio alongside the original picture. Check both channels against the reference over the final two seconds.']
    ],
    lion: ['A lion with a hawk’s cry',
      ['wave', 'Sample calls', 'Generate the lion clip and a separate sample of a hawk calling twice. Keep the lion’s video.'],
      ['audio', 'Align audio', 'Place the two calls on the 40 Hz audio latent timeline at the instants when the lion opens its mouth.'],
      ['blend', 'Combine streams', 'Pair the retimed calls with the lion’s video latents and decode them together without another denoising pass.']
    ],
    piano: ['Guitar to piano',
      ['wave', 'Piano sample', 'Generate a piano chord separately and remove the stray note, leaving G3, B3 and D4.'],
      ['audio', 'Time the attacks', 'Place the chord at each measured strum on the audio latent timeline. Vary the attack strength and let each chord decay into the room tone.'],
      ['encoder', 'VAE encoder', 'Transfer string vibration from the second strum to the third using a difference in encoder features. Keep the edited sound fixed.']
    ],
    groot: ['Cup pickup',
      ['tokens', 'Score image tokens', 'Read attention in four backbone layers to score how strongly each image token relates to the cup. Both runs use the same instruction.'],
      ['attention', 'Scale values', 'During the reach, rescale the image tokens’ value vectors inside the action head. Higher scores give cup features more influence.'],
      ['actions', 'Finish the task', 'Turn off the adjustment after the grasp phase. GR00T handles the placement and closes the drawer on its own.']
    ],
    plate: ['Plate selection',
      ['mask', 'Find both plates', 'Track both plates in GR00T’s visual features and use their relative depth to locate the target.'],
      ['shift', 'Steer after lift', 'Once the robot lifts the object, replace features of the other plate with nearby countertop features. Run the vision model again with the edited features.'],
      ['actions', 'Ease off', 'Amplify the difference between the two plate choices inside the policy. As the object reaches the chosen plate, reduce the steering and the sampling noise.']
    ],
    tomato: ['Packing order',
      ['frames', 'Locate the cans', 'Use color in the first camera image to locate each can. Track the gripper’s position and opening to tell when it has picked up or released a can.'],
      ['actions', 'Steer the reach', 'At each flow step, steer the mean of the next five actions toward the specified target. Reach for the tomato sauce first, then the soup.'],
      ['joints', 'Hold for inspection', 'While carrying the soup, steer the gripper toward the inspection point. Release that constraint after the hold so the policy can finish packing.']
    ],
    drawer: ['Top drawer',
      ['tokens', 'Isolate the embedding', 'Run the same instruction through the policy twice. On the second pass, zero the embedding that specifies the drawer’s position.'],
      ['cache', 'Adjust the cache', 'Subtract the second set of attention keys and values from the first. Add 2.5 times that difference to the original cache.'],
      ['actions', 'Open the drawer', 'Generate the next actions with the adjusted cache. The instruction stays the same and the policy gets no handle coordinates.']
    ]
  };

  // The VAE and transformer symbols come from the main skateboard diagram.
  const modelSymbol = id => document.querySelector('.net-map [data-node="'+id+'"] svg').innerHTML;
  const repeat = (count, draw) => Array.from({length:count}, (_,i)=>draw(i)).join('');
  const dot = (x,y,r=4) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor" stroke="none"/>';
  const tile = (x,y,w,h,alpha=1) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="currentColor" stroke="none" opacity="'+alpha+'"/>';
  const latent = '<rect x="9" y="12" width="92" height="56" rx="1"/><path opacity=".32" stroke-width="1" d="M20.5 12v56M32 12v56M43.5 12v56M55 12v56M66.5 12v56M78 12v56M89.5 12v56M9 23.2h92M9 34.4h92M9 45.6h92M9 56.8h92"/>';
  const patch = tile(32,23,23,22.5,.32)+tile(43.5,45.5,23,11,.55);
  const notes = '<path d="M7 17H103M7 40H103M7 63H103" opacity=".24"/>';
  const signals = [4,9,18,12,6,10,22,30,13,6,3,7,13,7,16,26,19,9,4,7,12,6,3];
  const signal = repeat(signals.length,i=>tile(10+i*4,40-signals[i],2.4,2*signals[i]));
  const cells = repeat(5,i=>'<rect x="'+(8+i*20)+'" y="9" width="14" height="12" rx="2"/>');
  const grid = document.querySelector('#net-grid').innerHTML;
  const art = {
    encoder:modelSymbol('encoder'), decoder:modelSymbol('decoder'), dit:modelSymbol('dit'), grid,
    mask:latent+patch+'<path d="M32 23H55V45H66.5V57H43.5V45H32Z" stroke-dasharray="3 3" stroke-width="2.3"/>',
    noise:latent+patch+repeat(25,i=>dot(34+((i*7)%19),25+(i*5%18),1.3))+repeat(9,i=>dot(45+(i*5%20),47+(i*3%8),1.2))+
      '<text x="78" y="43" font-size="30">ε</text>',
    track:'<path d="M7 63Q51 8 102 24" stroke-dasharray="4 5"/><g opacity=".48"><rect x="8" y="44" width="21" height="21"/><rect x="37" y="21" width="21" height="21"/></g><rect x="72" y="9" width="26" height="26"/>'+dot(18.5,54)+dot(47.5,31.5)+dot(85,22,6),
    path:'<path d="M9 9V68H103" opacity=".4"/><path d="M15 59 Q47 -24 97 59" stroke-dasharray="4 4" opacity=".55"/><path class="lp-trace" d="M15 59Q62 -6 97 36M85 35L98 37L94 24"/>'+dot(15,59)+dot(47,25)+dot(76,21),
    shift:latent+tile(20.5,34,23,23,.19)+tile(66.5,23,23,23,.54)+
      '<path stroke-dasharray="3 3" d="M21 34h22v23H21Z"/><path class="lp-trace" d="M32 45Q38 15 73 31M63 32L73 31L68 22" stroke-width="2.3"/>',
    blend:'<rect x="5" y="17" width="100" height="46"/>'+repeat(9,i=>tile(8+i*11,20,7,40,[.15,.21,.25,.5,.8,.65,.23,.15,.12][i]))+
      '<path d="M39 10V70M72 10V70" stroke-dasharray="4 3"/>',
    tokens:cells+tile(48,9,14,12,.65)+
      '<path opacity=".5" d="M15 21L25 53M35 21L46 53M75 21L64 53M95 21L84 53M15 21L84 53M95 21L25 53"/><path stroke-width="2.6" d="M55 21L44 53M55 21L65 53"/><g transform="translate(0 44)">'+cells+'</g>',
    attention:repeat(40,i=>tile(12+11*(i%8),10+12*Math.floor(i/8),9.4,10.4,i%8===4&&i<25?.95:[.32,.07,.17,.1,.36,.14,.08][i*3%7]))+
      '<rect fill="none" x="54.5" y="8" width="14" height="38" rx="1"/>',
    error:'<path opacity=".4" d="M9 8V67H102"/><path stroke-dasharray="4 4" d="M12 55Q28 10 48 25T98 14"/><path d="M12 56C28 14 32 62 58 49S86 35 98 16"/><path class="lp-trace" d="M49 27V51M44 32L49 26L54 32M44 46L49 52L54 46"/>'+dot(49,27,2.6)+dot(49,51,2.6),
    adjust:'<g transform="translate(9 0) scale(.82)">'+grid+'</g><path d="M95 18Q108 41 93 60Q75 81 27 69L16 65M21 75L14 64L26 60" class="lp-trace"/>',
    frames:'<rect x="23" y="8" width="79" height="50"/><rect x="16" y="15" width="79" height="50" fill="var(--bg)"/><rect x="9" y="22" width="79" height="50" fill="var(--bg)"/><path d="M10 60L31 40L53 61L68 46L87 64V71H10Z" fill="currentColor" fill-opacity=".18"/>'+dot(65,34,6),
    window:repeat(8,i=>tile(8+i*12,21,10,38,i>1&&i<5?.58:.15))+'<path d="M32 12H66V68H32Z"/><path d="M8 65H25M73 65H102" opacity=".4"/>',
    context:'<rect x="7" y="11" width="65" height="31" rx="2"/><rect x="39" y="38" width="65" height="31" rx="2"/>'+repeat(6,i=>tile(10+10.3*i,14,8,25,i>2?.68:.14)+tile(42+10.3*i,41,8,25,i<3?.68:.14)),
    state:'<path d="M25 11H98V62M17 18H91V69"/><rect x="10" y="25" width="74" height="50"/>'+
      repeat(15,i=>tile(14+i%5*13.7,29+Math.floor(i/5)*14.5,11,12,[.13,.78,.13,.13,.56,.27,.13,.13,.5,.13,.13,.42,.13,.13,.73][i])),
    swap:'<g opacity=".48"><path d="M17 20V60M55 20V60M93 20V60" stroke-dasharray="3 4"/></g><path class="lp-trace" d="M17 20C17 37 55 38 55 60M55 20C55 40 17 39 17 60M93 20V60"/>'+
      dot(17,14,7)+dot(55,66,7)+'<circle cx="55" cy="14" r="6"/><circle cx="93" cy="14" r="6"/><circle cx="17" cy="66" r="6"/><circle cx="93" cy="66" r="6"/>',
    joints:'<path d="M7 69H43M15 68V59H35V68M24 58L44 22L81 32L88 45M78 51L96 42M78 51L85 64M96 42L103 54" stroke-width="3"/><path d="M20 28Q35 5 65 15" stroke-dasharray="4 4"/><g fill="var(--bg)"><circle cx="24" cy="58" r="6"/><circle cx="44" cy="22" r="7"/><circle cx="81" cy="32" r="5"/></g>',
    wave:signal,
    audio:tile(28,12,33,56,.15)+'<path d="M28 10V70M61 10V70" stroke-dasharray="4 4"/>'+signal,
    cache:'<rect x="8" y="9" width="41" height="62" rx="1"/><rect x="61" y="9" width="41" height="62" rx="1"/>'+
      repeat(5,i=>tile(12,14+i*11,33,8,i===1?.85:.2)+tile(65,14+i*11,33,8,i===1?.85:.2)),
    actions:notes+'<path class="lp-trace" d="M7 25C27 25 26 7 48 7S88 26 103 16M7 41C30 44 47 49 67 36S89 39 103 45M7 67C28 70 44 50 56 55S75 66 103 58"/>'
  };

  function make(tag, name, text) {
    const el = document.createElement(tag);
    if (name) el.className = name;
    if (text) el.textContent = text;
    return el;
  }

  function draw(container, name, steps, start=0) {
    const flow = make('div','lp-flow');
    flow.setAttribute('role','group');
    flow.setAttribute('aria-label',name+'. Use the arrow keys to explore the stages.');
    const copy = make('div','lp-copy');
    copy.setAttribute('aria-live','polite');
    copy.setAttribute('aria-atomic','true');
    let hovered;
    function highlight(index) {
      clearTimeout(hovered);
      Array.from(flow.children).forEach((b,i)=>{
        const on=i===index;
        b.setAttribute('aria-pressed',String(on));
        b.tabIndex=on?0:-1;
        copy.children[i].setAttribute('aria-hidden',String(!on));
      });
    }
    steps.forEach(([symbol,label,explanation],i)=>{
      const b=make('button','lp-node');
      b.type='button';
      b.innerHTML='<svg viewBox="0 0 110 80" aria-hidden="true" class="lp-art">'+art[symbol]+'</svg>';
      b.append(make('span','',label));
      b.addEventListener('pointerenter', e=>{
        if(e.pointerType==='mouse') hovered=setTimeout(()=>highlight(i),105);
      });
      b.addEventListener('pointerleave',()=>clearTimeout(hovered));
      b.addEventListener('click',()=>highlight(i));
      b.addEventListener('focus',()=>highlight(i));
      b.addEventListener('keydown', e=>{
        const n=steps.length;
        const to={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
        if(typeof to!=='number')return;
        e.preventDefault();
        flow.children[to].focus();
      });
      flow.append(b);
      copy.append(make('p','',explanation));
    });
    highlight(start);
    container.replaceChildren(flow,copy);
  }

  const tip=()=>make('span','lp-tip','Hover or tap a stage');
  for(const row of document.querySelectorAll('#skill-library details[data-family]')) {
    const [intro,...steps]=skills[row.dataset.family];
    const region=row.querySelector('.skill-diagram');
    const diagram=make('div','lp-figure');
    region.append(make('p','lp-intro',intro),tip(),diagram);
    draw(diagram,row.querySelector('strong').textContent,steps);
  }

  const models={groot:'GR00T N1.6',plate:'GR00T N1.6',tomato:'π0.5',drawer:'π0.5',ronaldo:'Cosmos3',dunk:'Cosmos3'};
  function program(demo) {
    const initial=demo.dataset.explain;
    const panel=make('details','latent-program');
    const summary=make('summary');

    const label=make('span','lp-label');

    const toggle=make('span','lp-toggle');
    toggle.innerHTML='<span>View latent program</span><span>Hide latent program</span><svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 6L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
    summary.append(toggle);
    const head=make('div','lp-head');
    const model=make('span','lp-model');
    const options=make('div','lp-choices');
    const diagram=make('div','lp-figure');
    options.hidden=true;
    const description=make('span','lp-description');
    description.append(label,model);
    head.append(description,tip());
    panel.append(summary,options,head,diagram);
    const attach=()=>demo.append(panel);
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',attach,{once:true});
    else attach();

    function render(id, start=0) {
      const [name,...steps]=demos[id];
      panel.dataset.program=id;
      label.textContent=name;
      panel.setAttribute('aria-label','Latent program for '+name);
      model.textContent=models[id]||'MiniMax-H3';
      for(const b of options.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.value===id));
      draw(diagram,name,steps,start);
    }
    function choose(id) {
      panel.hidden=id==='recording'||id==='messi';
      if(panel.hidden) {
        panel.open=false;
        panel.dataset.program=id;
        return;
      }
      const group=id==='checkmate' ? ['checkmate','trade','black'] : [];
      options.hidden=!group.length;
      options.replaceChildren();
      if(group.length) {
        options.setAttribute('role','group');
        options.setAttribute('aria-label','Choose an example');
        group.forEach(k=>{
          const button=make('button','',demos[k][0]);
          button.value=k;
          button.type='button';
          // Open the step that differs between variants of the same sequence.
          const focus=2;
          button.addEventListener('click',()=>render(k,focus));
          options.append(button);
        });
      }
      render(id);
    }
    choose(initial);
    demo.addEventListener('demochange',({detail:{id,step,branch}})=>{
      if(branch) {
        if(!['checkmate','trade','black'].includes(panel.dataset.program)) choose('checkmate');
        if(branch!==panel.dataset.program) render(branch,2);
        return;
      }
      if(id!==panel.dataset.program) choose(id);
      if(!panel.hidden && Number.isInteger(step)) {
        render(id,step);
        panel.open=true;
      }
    });
  }
  document.querySelectorAll('#article [data-explain]').forEach(program);
})();
