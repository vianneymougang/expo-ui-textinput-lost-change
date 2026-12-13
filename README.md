# @expo/ui TextInput: onChangeText misses the last change on iOS

1. `npm install` (or `bun install`), then `npx expo start` and press `i` (iOS simulator, Expo Go).
2. Tap the field and type quickly, for example 20 letters at once with the simulator's hardware keyboard.
3. Wait until typing has ended, then press **Compare**.

**Expected:** "Same: N characters". The last value `onChangeText` delivered equals the field's text.

**Actual:** now and then, "DIFFERENT: field has 20, onChangeText gave 19". The last letter or two never reach `onChangeText`, even seconds after typing ended. Keep typing and comparing: the field keeps its text, so the counts grow.

`App.tsx` is the whole app. The field's own text is read with `useNativeState().get()`.
