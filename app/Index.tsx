
import { StyleSheet, Text, View } from "react-native";
import Navbar from "../com/Navbar";
import { SafeAreaView } from "react-native-safe-area-context";
import CreateNew from "../com/CreateNew";
import MyBooks from "../com/MyBooks";

export default function Home() {
  return (
    <SafeAreaView style={styles.backgroundContainer}>
      <Navbar title="Wisdom" />
      <View style={styles.container}>
        <CreateNew />
        <MyBooks/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    backgroundColor: "#F1F7F6",
  },
  container: {
    padding: 16,
  },
});
