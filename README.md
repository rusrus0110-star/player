================================================================================
🎵 AUDIO PLAYER REDUX
================================================================================

A modern audio player built with React, Redux Toolkit, and Ant Design.

## 🖼️ Screenshot

![Application Screenshot](./screenshot.png)

================================================================================
DESCRIPTION
================================================================================

This is an educational project demonstrating Redux Toolkit state management
for an audio player. It implements all essential features: play/pause,
seeking, volume control, playback speed, and repeat modes.

================================================================================
FEATURES
================================================================================

▶️ Play/Pause — control track playback
⏩ Seek — forward and backward by 10 seconds
🎚️ Progress Bar — display and control playback position
🔊 Volume — adjustable from 0 to 100%
🔇 Mute — toggle sound with volume memory
⚡ Playback Speed — 0.5x, 0.75x, 1.0x, 1.25x, 1.5x
🔁 Repeat Modes — none, one track, all tracks
🎨 Modern UI — built with Ant Design

================================================================================
PROJECT STRUCTURE
================================================================================

audio-player-redux/
├── public/
│ └── index.html
├── src/
│ ├── redux/
│ │ ├── slices/
│ │ │ └── audioPlayerSlice.js # Redux slice with reducers
│ │ └── store.js # Redux store configuration
│ ├── App.js # Main component
│ ├─ App.css # Styles
│ └── main.js # Entry point
├── package.json
└── README.md

================================================================================
REDUX ACTIONS
================================================================================

## playPause()

Toggles playback state (play/pause)

Usage:
dispatch(playPause());

## setTime(seconds)

Sets current playback position

Parameters:
seconds - number (0 to maxTime)

Usage:
dispatch(setTime(45)); // Set to 45 seconds

## changeVolume(volume)

Changes volume (0-100)

Parameters:
volume - number (0 to 100)

Usage:
dispatch(changeVolume(75)); // Set volume to 75%

## toggleMute()

Toggles mute mode with volume memory

Usage:
dispatch(toggleMute());

## seekForward(seconds)

Seeks forward by specified seconds

Parameters:
seconds - number

Usage:
dispatch(seekForward(10)); // +10 seconds

## seekBackward(seconds)

Seeks backward by specified seconds

Parameters:
seconds - number

Usage:
dispatch(seekBackward(10)); // -10 seconds

## setPlaybackRate(rate)

Sets playback speed (0.5, 0.75, 1.0, 1.25, 1.5)

Parameters:
rate - number (only allowed values)

Usage:
dispatch(setPlaybackRate(1.5)); // 1.5x speed

## nextRepeatMode()

Cycles through repeat modes: none → one → all → none

Usage:
dispatch(nextRepeatMode());

================================================================================
REDUX STATE STRUCTURE
================================================================================

{
isPlaying: false, // Playback active
currentTime: 0, // Current position (0..180)
maxTime: 180, // Track duration (constant)
volume: 50, // Volume (0..100)
isMuted: false, // Mute mode
previousVolume: 50, // Volume before mute
playbackRate: 1.0, // Playback speed
repeatMode: "none" // Repeat mode: "none", "one", "all"
}

================================================================================
ANT DESIGN COMPONENTS USED
================================================================================

- Card — player container
- Button — control buttons
- Slider — time and volume sliders
- Segmented — speed selector
- Tag — status indicators
- Collapse — debug panel
- Icons — from @ant-design/icons

================================================================================
AVAILABLE SCRIPTS
================================================================================

## npm start

Runs the app in development mode.
Open http://localhost:3000 to view it in the browser.

## npm run build

Builds the app for production to the build/ folder.
It correctly bundles React in production mode and optimizes the build.

## npm test

Launches the test runner in interactive watch mode.

## npm run eject

⚠️ WARNING: This is a one-way operation. Once you eject, you can't go back!
Ejects all configurations.

================================================================================
LEARNING OBJECTIVES
================================================================================

This project demonstrates:

✅ Working with Redux Toolkit (createSlice, configureStore)
✅ Managing complex state (flags, numbers, cyclic switching)
✅ "Remember and restore" logic (previousVolume for mute)
✅ Data constraints and validation in reducers
✅ Redux integration with React components
✅ Using Ant Design components
✅ Modern React development practices

================================================================================
IMPLEMENTATION DETAILS
================================================================================

## Automatic Mute

Setting volume to 0 automatically enables mute mode:

if (newVolume === 0) {
state.isMuted = true;
}

## Value Constraints

All input data is validated:

- currentTime is limited to 0..maxTime range
- volume is limited to 0..100 range
- playbackRate accepts only allowed values (0.5, 0.75, 1.0, 1.25, 1.5)

## Cyclic Switching

Repeat mode cycles in a loop:

const modes = ["none", "one", "all"];
const nextIndex = (currentIndex + 1) % modes.length;

## Mute with Memory

When toggling mute:

- If not muted: saves current volume to previousVolume, sets volume to 0
- If muted: restores volume from previousVolume

================================================================================
DEBUGGING
================================================================================

The interface includes a collapsible "Redux State (Debug)" panel that shows
the current store state in real-time. This is useful for:

- Monitoring state changes
- Understanding how actions modify the state
- Learning Redux Toolkit patterns
- Debugging issues

================================================================================
USAGE EXAMPLES
================================================================================

## Example 1: Basic Playback Control

Click the play button to start playback
Click again to pause
Use the progress bar to jump to a specific time

## Example 2: Volume Control

Drag the volume slider to adjust volume (0-100%)
Click the speaker icon to mute/unmute
Setting volume to 0 automatically enables mute

## Example 3: Seeking

Click "⏪" button to go back 10 seconds
Click "⏩" button to go forward 10 seconds
These buttons respect track boundaries (0 and maxTime)

## Example 4: Playback Speed

Click any speed button (0.5x, 0.75x, 1.0x, 1.25x, 1.5x)
The active speed is highlighted
Invalid speeds are ignored

## Example 5: Repeat Modes

Click the "Repeat" button to cycle through modes:

- "Repeat: Off" (none)
- "Repeat: One" (repeat current track)
- "Repeat: All" (repeat all tracks)

================================================================================
KNOWN LIMITATIONS
================================================================================

- maxTime is constant (180 seconds / 3 minutes)
- No actual audio file playback (this is a state management demo)
- Playback speed only accepts predefined values
- No playlist functionality
- No audio file loading

================================================================================
FUTURE ENHANCEMENTS
================================================================================

Potential improvements:

- Real audio playback using HTML5 Audio API
- Dynamic track duration based on loaded file
- Playlist support with multiple tracks
- Shuffle mode
- Track metadata display (artist, album, cover art)
- Keyboard shortcuts
- Persist state to localStorage
- Visualizer/waveform display
- Equalizer controls

# CONTRIBUTING

Pull requests are welcome! For major changes, please open an issue first to
discuss what you would like to change.

Steps to contribute:

1. Fork the repository
2. Create your feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request
