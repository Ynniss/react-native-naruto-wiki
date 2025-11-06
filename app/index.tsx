import { Character } from "@/types/Character";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [character, setCharacter] = useState<Character[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAnimes = async () => {
    try {
      const response = await fetch(
        "https://dattebayo-api.onrender.com/characters"
      );

      const result = await response.json();
      setCharacter(result.characters);
    } catch (error) {
      console.log(error);
    } finally {
    }
  };

  useEffect(() => {
    fetchAnimes();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList data={character} renderItem={renderItem} />
    </View>
  );
}

const renderItem = ({ item: characterItem }: { item: Character }) => (
  <View>
    <Text style={{ fontSize: 30, color: "#" }}>{characterItem.name}</Text>
  </View>
);

const styles = StyleSheet.create({
  text: {
    color: "#fff",
    backgroundColor: "black",
    alignSelf: "baseline",
  },
  container: {
    flex: 1,
    flexDirection: "column",
    padding: 4,
  },
});
