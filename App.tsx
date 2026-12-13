import { Button, FieldGroup, Host, Text, TextInput, useNativeState } from "@expo/ui";
import { useState } from "react";

// Type in the field, wait until typing has ended, then press "Compare".
// The last value onChangeText delivered should equal the field's text.
export default function App() {
  const text = useNativeState("");
  const [fromOnChangeText, setFromOnChangeText] = useState("");
  const [result, setResult] = useState("Type, wait, then press Compare.");

  const compare = () => {
    const inField = text.get();
    setResult(
      inField === fromOnChangeText
        ? `Same: ${inField.length} characters`
        : `DIFFERENT: field has ${inField.length}, onChangeText gave ${fromOnChangeText.length}`,
    );
    console.log(JSON.stringify({ inField, fromOnChangeText }));
  };

  return (
    <Host style={{ flex: 1 }}>
      <FieldGroup>
        <FieldGroup.Section>
          <TextInput
            value={text}
            placeholder="Type here"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setFromOnChangeText}
          />
          <Button label="Compare" onPress={compare} />
          <Text>{result}</Text>
        </FieldGroup.Section>
      </FieldGroup>
    </Host>
  );
}
