import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isPlaying: false, // воспроизведение активно или нет
  currentTime: 0, // текущая позиция трека в секундах (0 .. maxTime)
  maxTime: 180, // максимальная длительность трека (3 минуты = 180 сек) — константа
  volume: 50, // громкость от 0 до 100
  isMuted: false, // включён ли мут
  previousVolume: 50, // громкость до мута (для восстановления)
  playbackRate: 1.0, // скорость воспроизведения
  repeatMode: "none", // режим повтора: "none", "one", "all"
};

const audioPlayerSlice = createSlice({
  name: "audioPlayer",
  initialState,
  reducers: {
    // 1. Переключение воспроизведения
    playPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },

    // 2. Установка времени с ограничениями
    setTime: (state, action) => {
      const time = action.payload;
      if (time < 0) {
        state.currentTime = 0;
      } else if (time > state.maxTime) {
        state.currentTime = state.maxTime;
      } else {
        state.currentTime = time;
      }
    },

    // 3. Изменение громкости с автоматическим мутом
    changeVolume: (state, action) => {
      let newVolume = action.payload;

      // Ограничения 0-100
      if (newVolume < 0) {
        newVolume = 0;
      } else if (newVolume > 100) {
        newVolume = 100;
      }

      state.volume = newVolume;

      // Автоматический мут при громкости 0
      if (newVolume === 0) {
        state.isMuted = true;
      }

      // Автоматическое снятие мута при увеличении громкости
      if (newVolume > 0 && state.isMuted) {
        state.isMuted = false;
      }
    },

    // 4. Переключение мута с запоминанием громкости
    toggleMute: (state) => {
      if (!state.isMuted) {
        // Включаем мут
        state.previousVolume = state.volume;
        state.volume = 0;
        state.isMuted = true;
      } else {
        // Выключаем мут
        state.volume = state.previousVolume;
        state.isMuted = false;
      }
    },

    // 5. Циклическое переключение режима повтора
    nextRepeatMode: (state) => {
      const modes = ["none", "one", "all"];
      const currentIndex = modes.indexOf(state.repeatMode);
      const nextIndex = (currentIndex + 1) % modes.length;
      state.repeatMode = modes[nextIndex];
    },

    // 6. Установка скорости воспроизведения
    setPlaybackRate: (state, action) => {
      const allowedRates = [0.5, 0.75, 1.0, 1.25, 1.5];
      if (allowedRates.includes(action.payload)) {
        state.playbackRate = action.payload;
      }
      // Если значение не из списка — не меняем ничего
    },

    // 7. Перемотка вперёд
    seekForward: (state, action) => {
      const seconds = action.payload;
      state.currentTime = Math.min(state.currentTime + seconds, state.maxTime);
    },

    // 8. Перемотка назад
    seekBackward: (state, action) => {
      const seconds = action.payload;
      state.currentTime = Math.max(state.currentTime - seconds, 0);
    },
  },
});

export const {
  playPause,
  setTime,
  changeVolume,
  toggleMute,
  nextRepeatMode,
  setPlaybackRate,
  seekForward,
  seekBackward,
} = audioPlayerSlice.actions;

export default audioPlayerSlice.reducer;
