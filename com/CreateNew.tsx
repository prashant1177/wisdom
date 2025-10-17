import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

function CreateNew() {
  const router = useRouter();
  return (
    <TouchableOpacity onPress={() => router.navigate('/StartNew')} style={styles.button}>
      <Text style={styles.buttonText}>Start New</Text>
    </TouchableOpacity>
  );
}

CreateNew.propTypes = {};

const styles = StyleSheet.create({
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
export default CreateNew;
