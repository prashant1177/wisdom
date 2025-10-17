import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import date from "../assets/date-input.png";

function BookItems() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.leftContainer}>
        <Text style={styles.addSign}>+</Text>
      </TouchableOpacity>
      <View style={styles.rightContainer}>
        <View>
          <Text style={styles.title}>The Midnight Garden</Text>
          <Text style={styles.subText}>10 Pages</Text>
        </View>
        <View style={styles.rightContainer2}>
          <Image source={date} />
          <Text style={styles.dateText}>From 17 Oct, 2025</Text>
        </View>
      </View>
    </View>
  );
}

BookItems.propTypes = {};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flexDirection: "row",
    marginTop: 24,
    borderRadius: 16,
    elevation: 6,
  },
  leftContainer: {
    backgroundColor: "#00033D",
    justifyContent: "center",
    alignItems: "center",
    borderTopStartRadius: 16,
    borderBottomLeftRadius: 16,
    paddingHorizontal: 16,
  },
  addSign: {
    color: "#977DFF",
    fontSize: 64,
    fontWeight: "900",
  },
  rightContainer: {
    backgroundColor: "#fff",
    padding: 16,
    justifyContent: "space-between",
  },
  headingContianer: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    color: "#00033D",
    fontSize: 18,
    fontWeight: "600",
  },
  subText: {
    color: "#80818D",
    fontSize: 12,
    fontWeight: "600",
  },
  rightContainer2: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: 24,
  },
  dateText: {
    color: "#00033D",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 4,
  },
});

export default BookItems;
