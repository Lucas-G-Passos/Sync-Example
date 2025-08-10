import { FlatList, StyleSheet, Text, View } from "react-native";
import { PersonType } from "@/contexts/connectionContext";

interface Props {
  persons: PersonType[];
}

const style = StyleSheet.create({
  List: {
    backgroundColor: "white",
    color: "black",
    borderColor: "red",
    borderStyle: "solid",
    borderWidth: 1,
    minWidth: 250,
    maxHeight: 600,
  },
});

export default function PersonList({ persons }: Props) {
  return (
    <FlatList
      style={style.List}
      data={persons}
      keyExtractor={(item, index) => "key" + index}
      renderItem={({ item }) => (
        <View style={{ padding: 10 }}>
          <Text>Nome: {item.nome}</Text>
          <Text>Idade: {item.idade}</Text>
        </View>
      )}
    />
  );
}
