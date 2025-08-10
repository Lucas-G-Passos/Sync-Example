import { Text, View } from "react-native";
import PersonList from "@/components/personList";
import { useEffect, useState } from "react";
import { PersonType, useCTX } from "@/contexts/connectionContext";
import PersonAdd from "@/components/personAdd";

export default function Index() {
  const [person, setPerson] = useState<PersonType[]>([]);
  const [refresh, setRefresh] = useState<number>(0);

  const handlePersonAdded = () => {
    setRefresh((prev) => prev + 1);
  };

  useEffect(() => {
    const get = async () => {
      fetch("http://192.168.1.171:8080/person/all")
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          setPerson(data);
        })
        .catch((error) => {
          console.error("Fetch error:", error);
        });
    };

    get();
  }, [refresh]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
      }}
    >
      <PersonAdd onRefresh={handlePersonAdded} />
      <PersonList persons={person} />
    </View>
  );
}
