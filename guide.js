const guide = [
  {
    title: "Video & projection",
    groups: [
      {
        name: "Projector placement",
        steps: [
          {
            page: "14, 50",
            title: "Position the projector table",
            text: "Place it behind the large screen, straight back about five big steps on the basketball sideline. Wait for the screen and curtains to be in place before aligning the picture.",
            photo: "photos/50",
          },
          {
            page: "50",
            title: "Run the long HDMI cable",
            text: "Read the labels on both ends before laying it out. Keep the source end at the Mac table. Run the display end around the left side of the curtains to the projector.",
          },
          {
            page: "50–51",
            title: "Connect the rear HDMI port",
            text: "Plug the display end directly into the back of the projector. The old side adapter caused dropouts. Connect power at the back wall and turn the projector on.",
            photo: "photos/51",
          },
          {
            page: "51",
            title: "Set the angle",
            text: "Use the small box inside the projector case to prop up the front as pictured. Make sure the projector sits firmly and the vents stay clear.",
            photo: "photos/tilt",
          },
        ],
      },
      {
        name: "Mac connections",
        steps: [
          {
            page: "17, 20",
            title: "Restart before connecting cables",
            text: "Place the Roots Mac left of the mixer. Connect its charger to the Furman. Before service, restart the Mac with peripherals disconnected. Leave ProPresenter closed.",
          },
          {
            page: "20, 50",
            title: "Connect the projector first",
            text: "With the projector on, connect the long HDMI to the Mac’s right side. Confirm the projector shows the Mac. If the screen stays blank, check the selected HDMI source and the cable direction.",
          },
          {
            page: "51",
            title: "Align and focus",
            text: "With the screen and curtains in place, adjust height and focus on the projector. Look at the front of the screen. Check that all four corners fit and small text is sharp.",
          },
          {
            page: "21, 23",
            title: "Connect the ATEM second",
            text: "Plug the blue HDMI into the white USB-C adapter beside the charger on the left. Trace the far end to ATEM HDMI 2. Now open ProPresenter.",
            photo: "21",
          },
          {
            page: "18, 25",
            title: "Check Mac audio",
            text: "Connect the Mac headphone jack to the mixer’s AUX IN 5/6 pair. Ask sound to verify a test clip before service.",
            photo: "photos/18",
          },
        ],
      },
      {
        name: "Slides and countdown",
        steps: [
          {
            page: "30–31",
            title: "Test both pictures",
            text: "Send a test slide. Check the room screen and ATEM preview 2. If both are right, leave screen settings alone.",
          },
          {
            page: "30",
            title: "If the room output is wrong",
            text: "Open ProPresenter, Preferences, Screens, then Screen Configuration. Under Audience, select Main Output. On Hardware, choose BenQ PJ.",
          },
          {
            page: "30",
            title: "If you see Disconnected Display",
            text: "Restarting ProPresenter interrupts slides. Before service, close it, unplug and reconnect the projector HDMI with the projector on, then reopen ProPresenter and check again.",
          },
          {
            page: "31",
            title: "If the stream slides are wrong",
            text: "Under Audience, select ATEM+Chromakey+Mask below Main Output. In Hardware, choose BMD HDMI. Check preview 2 again.",
          },
          {
            page: "26",
            title: "Start the countdown at the cue",
            text: "Clear all media actions to stop the ten-second slide timers. Select the countdown at the top of the service sequence. Check that it advances on screen.",
          },
        ],
      },
    ],
  },
  {
    title: "Livestream",
    groups: [
      {
        name: "ATEM and internet",
        steps: [
          {
            page: "17, 23",
            title: "Power the switcher and monitor",
            text: "Use the Mac’s Furman for the ATEM and external monitor. Run the short HDMI from the main cable box between HDMI OUT and the monitor’s HDMI input.",
            photo: "23",
          },
          {
            page: "23, 55, 62",
            title: "Check each HDMI input",
            text: "Connect the large room camera to 1, the Mac’s blue cable to 2 and the small pastor camera to 3. Verify each preview. See Cameras for mounts and framing.",
          },
          {
            page: "22–23",
            title: "Check which network is in use",
            text: "Ask the lead which route is active. For 5G, place the modem on the Furman with antennas up. Connect power beside the right antenna. Trace ATEM Ethernet to the rightmost Ethernet port on the modem.",
            photo: "22",
          },
          {
            page: "19, 23, 27",
            title: "Distinguish the other cables",
            text: "The yellow router ports serve mixer control. An older diagram shows ATEM Ethernet going to a Mac adapter. Confirm the intended route before moving any working cable.",
          },
          {
            page: "18, 25",
            title: "Listen for speech",
            text: "Connect the red and white AUX OUT 5/6 leads through the adapter to ATEM Mic 1. Confirm Mic 1 is on. Have someone speak and watch the audio meters.",
            photo: "i5",
          },
        ],
      },
      {
        name: "Recording and YouTube",
        steps: [
          {
            page: "6, 54",
            title: "Check the room with the team",
            text: "Confirm the stage and screen are ready, walkways are clear and the camera cable crosses the doorway under its protector.",
          },
          {
            page: "24",
            title: "Prepare the backup drive",
            text: "Get the small drive case from the worship leader’s laptop bag. Connect the drive via its USB to USB-C adapter to ATEM USB OUT. Check for a green DISK light. If it stays dark, check the adapter with the lead.",
            photo: "24",
          },
          {
            page: "Team check",
            title: "Confirm the YouTube event",
            text: "Have the authorized operator verify today’s channel, event, visibility and whether YouTube starts automatically. The PDF does not specify the account workflow. Wait for the cue before sending anything public.",
          },
          {
            page: "24",
            title: "Start recording and streaming",
            text: "At the cue, press ON AIR and REC. Confirm both are active. Have the operator check YouTube Studio and start the event there if manual start is required.",
          },
          {
            page: "Team check",
            title: "Verify as a viewer",
            text: "Open the viewer link on another device with headphones. Check for moving video, the intended picture and clear speech. Keep REC running if the stream fails so the worship leader can upload the backup.",
          },
        ],
      },
      {
        name: "Recovery only",
        steps: [
          {
            page: "27",
            title: "If the cache fills",
            text: "First trace the Ethernet cable and confirm the correct destination. Only if the Mac supplies guest Wi-Fi and the lead approves an interruption, turn Wi-Fi off for 10 to 15 seconds. Rejoin CITYOFSEATTLEGUEST, scroll down in the portal and select Proceed. Check that the cache drains. Skip this reset on direct 5G.",
          },
          {
            page: "28–29",
            title: "Restore ATEM settings only with the lead",
            text: "A restore replaces the current settings. Do this off air. Get the Ethernet adapter from the black bag. Connect the Mac to the network with the orange cable and verify ATEM Software Control can see the switcher.",
          },
          {
            page: "29",
            title: "Choose the saved configuration",
            text: "In ATEM Software Control, choose File, then Restore. Browse Desktop → LIVESTREAM STUFF → ATEM Settings → RavEck Final Setup. After restoring, recheck the network route, previews, Mic 1 and recording drive.",
          },
        ],
      },
    ],
  },
  {
    title: "Sound",
    groups: [
      {
        name: "Stage box and speakers",
        steps: [
          {
            page: "4–5",
            title: "Bring the sound equipment into the gym",
            text: "Wheel the cart with the subs and stage box from the back corner of the storage room through the recital room. Get the sound box from the recital room nook.",
          },
          {
            page: "10",
            title: "Collect speakers and poles",
            text: "Find the main speakers in the box on the recital room stage. Get the numbered poles from the main media cart.",
          },
          {
            page: "6–9",
            title: "Check the stage location",
            text: "The setup team places the stage. Check the position against the photo before running cables. Leave space for the centered snake behind it and equal speaker spacing on both sides.",
            photo: "photos/7",
          },
          {
            page: "4, 8–10",
            title: "Position the stage box (snake)",
            text: "Center the snake behind the stage with its back toward the stage. Plug its power into the wall beneath the bench. The yellow can light cord also uses this wall.",
            photo: "photos/8",
          },
          {
            page: "8–10",
            title: "Set the subs and poles",
            text: "Put one sub on each side about two long steps from the stage, clear of the curtain. Line up the fronts with the front of the stage. Match each numbered pole to its sub because the tilt differs. Mount the matching main speakers with a teammate.",
            photo: "photos/10",
          },
          {
            page: "11–13",
            title: "Find the speaker cables",
            text: "Use the red-lidded box separate from the band cables. For each side get a long red XLR and a power lead with two cords attached. Find both sub XLRs, including the extra-long one.",
          },
          {
            page: "13, 18",
            title: "Link the stage box to the mixer",
            text: "Plug the long snake data cable into AES50 A on the back of the stage box. Route it behind the curtains and along the far gym wall. Connect the other end to AES50 A on the mixer. Check the A label at both ends. REMOTE CONTROL is for the router.",
            photo: "photos/18",
          },
          {
            page: "11, 13",
            title: "Wire the two mains",
            text: "Trace the red XLR from snake output 15 MAIN L to left speaker IN 1. Run output 16 MAIN R to right speaker IN 1. Leave output 14 for the subs.",
            photo: "photos/13",
          },
          {
            page: "11",
            title: "Set both speaker panels",
            text: "Set each main speaker’s Gain near 35% and Limit near 75%. Check both sides before sound check.",
            photo: "photos/11",
          },
          {
            page: "12–13",
            title: "Connect the subs separately",
            text: "Run snake output 14 SUBS to IN 1 on the first sub. Run the extra-long XLR from that sub’s THRU 1 behind the curtains to IN 1 on the other sub. Set both volumes just above halfway.",
            photo: "photos/12",
          },
          {
            page: "10–13",
            title: "Connect power on both sides",
            text: "Route the paired power leads from the rear of the snake behind the curtains, then straight out to each sub. Connect both the sub and main speaker on each side. Keep cables clear of walkways.",
          },
        ],
      },
      {
        name: "Mixer and microphones",
        steps: [
          {
            page: "14",
            title: "Set out the mixer table",
            text: "Place one table at the back of the gym for the board and Mac. Leave room to reach the rear connections.",
          },
          {
            page: "17",
            title: "Connect the Furman",
            text: "Use its extension cord to reach the outlet on the side of the column. Check power for the router, mixer, Mac, ATEM, monitor and 5G modem. Check the camera and lamp extensions with the setup team.",
            photo: "photos/17",
          },
          {
            page: "15, 24",
            title: "Collect small items",
            text: "Ask the worship leader for the rechargeable battery bag, pastor mic with both pouches, announcement mic, Roots Mac and backup drive in its small case.",
          },
          {
            page: "17–19",
            title: "Power and connect the board",
            text: "Connect the board and router to the Furman. Run Ethernet from any yellow router port to REMOTE CONTROL on the board. Verify the separate AES50 A cable is in place.",
            photo: "photos/19",
          },
          {
            page: "18, 25",
            title: "Check the red and white pairs",
            text: "Look behind the mixer for the tucked leads. AUX IN 5/6 receives the Mac headphone output. AUX OUT 5/6 sends the mix to ATEM Mic 1. Play a clip and have the stream operator check audio.",
            photo: "photos/18",
          },
          {
            page: "33",
            title: "Find the board controls",
            text: "Locate Scenes, group and in-ear controls, instrument faders, input gain, EQ and the main display in the photo.",
            photo: "photos/33",
          },
          {
            page: "34",
            title: "If the board settings changed",
            text: "Only before sound check with the lead, press VIEW in Scenes. Scroll to the most recent dated gym scene and reload it. A recall changes the whole mix. Skip if the board is already correct.",
            photo: "photos/34",
          },
          {
            page: "15, 36",
            title: "Check microphones individually",
            text: "Get charged batteries, the pastor’s two pouches and the announcement mic. Confirm each source with the band. Select CH 1–8 or CH 9–16 and press SELECT on the channel. Keep the usual assignments unless the lead approves a change.",
            photo: "photos/36",
          },
          {
            page: "36, 48",
            title: "Verify the stage signal",
            text: "Ask for one voice or instrument at a time. Confirm the matching meter moves. If several sources are missing, check snake power and AES50 A at both ends. If one is missing, trace that mic to its labeled stage input. Keep unused mics muted.",
          },
        ],
      },
      {
        name: "Levels and sound check",
        steps: [
          {
            page: "45–46",
            title: "Set the starting levels",
            text: "At rehearsal, start main LR around −10 to −8 dB with speaker Gain near 35%. Begin with input gain low. For each source set its channel fader to the 0 mark and raise gain gradually while the musician plays. Aim for −30 to −18 on the channel meter. Avoid red peaks.",
            photo: "photos/46",
          },
          {
            page: "45, 48",
            title: "Mix with the faders",
            text: "After initial setup, changing input gain also changes the musicians’ in-ear levels. Use small channel fader changes for the room. Lower what stands out before raising a quiet source. Listen again each week.",
          },
          {
            page: "42",
            title: "Set the sub level at rehearsal",
            text: "Find the strip labeled SUB on the right. The guide calls it Matrix 8. Verify the label before adjusting. Set bass separately from main LR, then leave both steady through service.",
            photo: "photos/42",
          },
          {
            page: "47",
            title: "Measure at the back of the gym",
            text: "Find the meter behind the board. Press power to measure or hold it for the light. The guide gives 80 to 90 dB as a reference at the board. Softer is fine. Check up front too. Reduce sustained levels over 90 dB. This is a mix reference, not a hearing safety limit.",
            photo: "photos/47",
          },
          {
            page: "Team check",
            title: "Prevent feedback",
            text: "Keep mics behind the main speakers and pointed away from loudspeakers. Ask speakers to stay close to the mic. If it rings, lower or mute that channel immediately, check its position and bring it back slowly.",
          },
        ],
      },
      {
        name: "Band and channel controls",
        steps: [
          {
            page: "35",
            title: "Rename an instrument or musician if needed",
            text: "Select the channel or bus. Press SETUP, then use PAGE SELECT to reach NAME/ICON. Edit its name, icon or color.",
            photo: "photos/35",
          },
          {
            page: "37",
            title: "Switch cajon channels to cymbals if needed",
            text: "Before practice, select channel 1 or 2 on the left. Open Library and scroll to the bottom of the channel list. Verify the destination and load the matching preset. Repeat for the other channel. Loading replaces settings.",
            photo: "photos/37",
          },
          {
            page: "40",
            title: "Find the groups and effects",
            text: "Choose GROUP DCA 1–8. Blue controls percussion, green other instruments and purple vocals. BUS 9–16 includes reverb and other effects on 13–16. Usually leave these unchanged.",
            photo: "photos/40",
          },
          {
            page: "40",
            title: "Help with in-ears if asked",
            text: "The band usually handles monitors in the Behringer app. For a requested change, choose BUS 1–8, select that musician’s bus, then press SENDS ON FADER. Adjust the left instrument faders gently. Press SENDS ON FADER again to exit.",
          },
          {
            page: "43, 45",
            title: "Read the EQ graph",
            text: "Select the instrument and use PAGE SELECT to reach EQ. Choose band 1, 2, 3 or 4 to match the graph.",
            photo: "photos/43",
          },
          {
            page: "45",
            title: "Adjust EQ if needed",
            text: "Q sets width, FREQ sets the center frequency and EQ GAIN changes boost or cut. Leave input gain alone.",
            photo: "photos/45",
          },
        ],
      },
      {
        name: "Livestream mix",
        steps: [
          {
            page: "38–39, 44",
            title: "Separate room mics from playback",
            text: "Select CH 17–24. Find the two computer channels and room mics 19 and 20. The band usually sets up those mics to add gym ambience to the stream.",
            photo: "photos/38",
          },
          {
            page: "44",
            title: "Keep click and room mics out of the mains",
            text: "Select each room mic or click channel. On MAIN check the bottom-left LR control. It should be gray, not orange. Confirm the click only reaches the intended ears and the room mics reach the stream.",
            photo: "photos/44",
          },
          {
            page: "42",
            title: "Listen to the stream mix",
            text: "In the Matrix bank, press SOLO on 1 or 2 and listen on headphones. Use Matrix 1 and 2 for overall stream volume. Start with the house mix. Release SOLO after checking.",
            photo: "photos/42",
          },
          {
            page: "41",
            title: "Boost speech on the stream only",
            text: "In BUS 9–16 select the linked Stream+ pair 11 and 12. Press SENDS ON FADER. Add a little of the speaking mic while monitoring the stream. This adds to the house mix, so it cannot remove a source. Press SENDS ON FADER again to exit.",
            photo: "photos/41",
          },
        ],
      },
    ],
  },
  {
    title: "Cameras",
    groups: [
      {
        name: "Room camera · input 1",
        steps: [
          {
            page: "14",
            title: "Place two tables by the main entrance",
            text: "Set them side by side, parallel to the wall. Leave enough room to reach the backs of the cameras.",
          },
          {
            page: "14, 53",
            title: "Position the large tripod",
            text: "Use the two camera tables by the main entry, parallel to the wall. Check that both tables are stable. Place the tripod toward the back right, fully extend the legs and keep each foot well inside the edges.",
            photo: "photos/53",
          },
          {
            page: "55",
            title: "Mount the large camera",
            text: "Attach the mounting adapter under the camera. Slide it onto the tripod and tighten the side screw. Use the side crank to raise it above the audience as far as you can comfortably reach.",
          },
          {
            page: "54–55",
            title: "Connect power and HDMI",
            text: "Use the outlet below the table. Connect the long HDMI cable to HDMI OUT on the back of the camera.",
            photo: "photos/55",
          },
          {
            page: "54–55",
            title: "Protect the doorway crossing",
            text: "Run the HDMI cable under the cable protector across the doorway, then behind the sound board to ATEM input 1. Make sure the crossing is flat. Check preview 1.",
            photo: "photos/54",
          },
          {
            page: "13, 25, 55",
            title: "Confirm the audio path with the lead",
            text: "A camera note mentions feeding left and right from the snake. Those outputs also feed the speakers. Leave 15 and 16 connected to the mains and verify the board feeds ATEM Mic 1. Ask the lead before adding camera audio.",
          },
          {
            page: "56",
            title: "Frame the stage",
            text: "Center the shot on the stage. Align the top of the picture with the top of the projector screen. Include only about the first row of chairs at the bottom. Check the team’s filming restrictions.",
          },
          {
            page: "57",
            title: "Level the top edge",
            text: "If the stage appears tilted, have someone steady the tripod and shorten the front left leg about one inch. Check the top edge again and lock the leg.",
          },
          {
            page: "58",
            title: "Set manual focus",
            text: "Press FOCUS and turn the focus ring until the stage is sharp. Look for yellow highlights on stage. People walking in front should stay out of focus.",
            photo: "photos/58",
          },
          {
            page: "58–59",
            title: "Check brightness and motion",
            text: "If dark, use the exposure toggle and adjustment switch. Try the guide’s starting values of 3 dB for exposure and 24 on the shutter display. Recheck both because one adjustment may reset the other. Check moving people for blur.",
          },
        ],
      },
      {
        name: "Pastor camera · input 3",
        steps: [
          {
            page: "60–61",
            title: "Prepare a stable tripod",
            text: "Work left of the sound board. Fully extend and lock the small tripod. The PDF shows two legs on a bench and one on a chair as a temporary arrangement. Ask the lead for a secure, level support before mounting. Leave the battery out.",
          },
          {
            page: "60",
            title: "Fit the mounting plate",
            text: "Keep the plate attached to the camera for storage. Loosen its screw, rotate the plate forward as shown, secure it and slide it in from the rear of the tripod head.",
            photo: "photos/60",
          },
          {
            page: "60",
            title: "Insert the battery after mounting",
            text: "Slide the mount all the way forward to open the battery door. Fit the battery and shut the door. Slide back to center, lock and check the camera is secure.",
          },
          {
            page: "23, 62",
            title: "Connect and select C2",
            text: "Connect camera HDMI to ATEM input 3. Turn on the top power switch. Choose C2 for the saved pastor settings. Check preview 3 for a 16:9 picture without side bars, text or guide lines.",
            photo: "photos/62",
          },
          {
            page: "63–64",
            title: "Use autofocus and zoom in fully",
            text: "Set AUTO focus on the small camera. Turn the zoom ring all the way in. Line up the top left of the projector screen with the top left of the picture. Recheck the clean feed on the monitor.",
            photo: "photos/63",
          },
        ],
      },
    ],
  },
  {
    title: "Lights",
    groups: [
      {
        name: "Rear lights and controls",
        steps: [
          {
            page: "4, 69",
            title: "Collect lights and switches",
            text: "Get help taking the heavy blue light box down from the side shelf in the back room. Use the empty speaker dolly. Look for the can lights on the recital room stage and collect the switches at the front desk.",
          },
          {
            page: "66",
            title: "Place the two can lights",
            text: "Place each about five paces behind its speaker. Use the one labeled left by the seats. Move them outward until the speakers cast no shadows. Raise to the guide’s top mark of 49 and aim at center stage, clear of the back wall.",
          },
          {
            page: "10, 66",
            title: "Power the cans",
            text: "Plug the left can into the wall straight back behind the curtain. Check the yellow can light cord at the wall below the bench on the other side.",
          },
          {
            page: "67",
            title: "Set the switches in order",
            text: "Press OFF on ALL ON/OFF first. Then press ON on 2 LIGHTS ON/OFF. Put the ALL switch back in the bag. During service use only the 2 LIGHTS switch.",
            photo: "photos/67",
          },
        ],
      },
      {
        name: "Strip lights",
        steps: [
          {
            page: "68",
            title: "Place the strip lights",
            text: "Set strips in front of the speakers and aim upward at the musicians’ upper bodies. Use the third socket at the subwoofer power connection, or an extension to another outlet. Match the pictured repeating RGB pattern with the buttons.",
            photo: "photos/rgb",
          },
        ],
      },
    ],
    note: "Guide update needed. Add setup instructions and current photos for the new lights, including placement, power connections and controls. Ask the media lead which fixtures are in use today. Follow the steps below only for matching equipment.",
  },
  {
    title: "Pack up",
    groups: [
      {
        name: "After the service",
        steps: [
          {
            page: "Team check",
            title: "Confirm the stream and recording have ended",
            text: "Ask the operator to confirm YouTube has ended and the recording has finished writing before disconnecting anything. Give the drive to the worship leader, especially if the livestream failed.",
          },
          {
            page: "60, 67",
            title: "Return the small parts",
            text: "Keep the pastor camera plate attached and lined up to fit its bag. Account for both light switches, batteries, mic pouches and adapters.",
          },
          {
            page: "11",
            title: "Separate the speaker cables",
            text: "Coil the long red XLR cables and paired power cords. Keep them in the red-lidded box, separate from the band cables.",
          },
        ],
      },
      {
        name: "Pack the media box",
        steps: [
          {
            page: "72",
            title: "Check the layout before loading",
            text: "Face the open doors. The photo shows the finished layout. Compare it with the picture taped inside the box. Use the following order as a starting point and adjust for the gear on hand.",
            photo: "photos/72",
          },
          {
            page: "72",
            title: "Fit the large case at the back right",
            text: "Stand the silver-edged black case upright on the right, with its handle facing out. Leave space in front for the monitor and bins.",
          },
          {
            page: "72",
            title: "Build the left stack",
            text: "Put the low black case on the floor to the left of the large case. Set the smaller black case above it with its handle out. Place the packed BenQ box on top. Stand the long padded bag along the far left wall.",
          },
          {
            page: "72",
            title: "Stack the red-lidded bins",
            text: "Place the two bins one above the other at the lower right. Match the monitor position in the photo with its back facing you. Keep pressure off the screen.",
          },
          {
            page: "72",
            title: "Stow the stands, bags and cables",
            text: "Lay the long folded pieces horizontally above the cases. Fit the long zippered bag across the top with coiled cables behind it. Nest the folded frame and small stand at the front.",
          },
          {
            page: "Team check",
            title: "Close without forcing the doors",
            text: "Check that the gear is stable and no straps, plugs or cables stick out. If the doors catch, compare the load with the photo and reposition the item in the way.",
          },
        ],
      },
      {
        name: "Where equipment goes",
        steps: [
          {
            page: "10",
            title: "Main speakers · recital room",
            text: "Return the main speakers to their box on the stage in the recital room, also called the kids’ room. Return the matching numbered poles to the main media cart.",
          },
          {
            page: "4",
            title: "Subs and stage box · back storage room",
            text: "Keep the subs and stage box together on their cart. Return it to the back corner of the storage room reached through the men’s restroom when clear.",
          },
          {
            page: "5",
            title: "Sound box · recital room nook",
            text: "The guide identifies the nook in the recital room as the pickup spot for the sound box. Check the label with the lead before moving the packed media box.",
          },
          {
            page: "Team check",
            title: "Media box · confirm with the lead",
            text: "Guide update needed. Confirm whether the packed media box is the sound box on page 5. Add the room name and a photo of the exact parking spot.",
          },
          {
            page: "7",
            title: "Stage · ask the setup team",
            text: "Guide update needed. Page 7 shows stage placement in the gym only. Ask the setup team where to return the platforms and add the storage room and a photo to the guide.",
          },
        ],
      },
    ],
  },
];
