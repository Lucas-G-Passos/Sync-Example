import { TextInput, View } from "react-native";
import { useState } from "react";
import { StyleSheet, Button } from "react-native";
import { useCTX } from "@/contexts/connectionContext";

interface Props {
  onRefresh: () => void;
}

export default function PersonAdd({ onRefresh }: Props) {
  const [nome, setNome] = useState<string>("");
  const [idade, setIdade] = useState<string>("");
  const { connection } = useCTX();

  const handleAddPerson = async (nomeProp: string, idadeProp: string) => {
    try {
      if (!nome || !idade) return;
      const response = await fetch("http://192.168.1.171:8080/person/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nomeProp,
          idade: parseInt(idadeProp),
        }),
      });

      if (response.ok) {
        setNome("");
        setIdade("");
        onRefresh();
      } else {
        throw new Error("Failed to add person");
      }
    } catch (error) {
      console.error("Error adding person:", error);
    }
  };
  return (
    <View style={style.container}>
      <TextInput placeholder="Nome" onChangeText={setNome} value={nome} />
      <TextInput
        placeholder="Idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />
      <Button
        title="Send"
        disabled={!connection}
        onPress={() => {
          handleAddPerson(nome, idade);
          setNome("");
          setIdade("");
          onRefresh();
        }}
      />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    backgroundColor: "white",
    color: "black",
    borderColor: "red",
    borderStyle: "solid",
    borderWidth: 1,
    minWidth: 250,
    maxHeight: "auto",
  },
});
