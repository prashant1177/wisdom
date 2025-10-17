import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Navbar from "../com/Navbar";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function StartNew() {
  const router = useRouter();
  const saveBook = () => {
    router.navigate("/Index");
  };
  return (
    <SafeAreaView style={styles.backgroundContainer}>
      <Navbar title="Start New Journey" />
      <View style={styles.container}>
        <View style={styles.containerTextInput}>
          <TextInput style={styles.textInput} />
        </View>
        <TouchableOpacity onPress={saveBook} style={styles.button}>
          <Text style={styles.buttonText}>Start New</Text>
        </TouchableOpacity>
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
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
  containerTextInput: {
    color: "#00033D",
    fontSize: 24,
    fontWeight: "800",
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  textInput: {
    padding: 16,
    color: "#00033D",
    fontSize: 24,
    fontWeight: "800",
  },
  button: {
    backgroundColor: "#00033D",
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    borderRadius: 12,
    elevation: 6,
  },
  buttonText: {
    fontSize: 24,
    color: "#977DFF",
    fontWeight: "700",
  },
});
