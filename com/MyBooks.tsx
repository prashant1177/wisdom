import React from "react";
import { StyleSheet, View, Text, Image } from "react-native";
import Bookopen from "../assets/Bookopen.png";
import BookItems from "./BookItems";

function MyBooks() {
  return (
    <View style={styles.container}>
      <View style={styles.headingContianer}>
        <Image source={Bookopen} />
        <Text style={styles.title}>Your Books</Text>
      </View>
      <BookItems />
      <BookItems />
      <BookItems />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "space-between",
    marginTop: 24,
  },
  headingContianer: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    color: "#00033D",
    fontSize: 24,
    fontWeight: "600",
    marginLeft: 12,
  },
});

export default MyBooks;
