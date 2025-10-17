import React from "react";
import PropTypes from "prop-types";
import { Image, StyleSheet, Text, View } from "react-native";
import setting from "../assets/settings.png";

function Navbar({ title }) {
  return (
    <View style={styles.navContainer}>
      <Text style={styles.title}>{title}</Text>
      <Image source={setting}/>
    </View>
  );
}

Navbar.propTypes = {};

const styles = StyleSheet.create({
  navContainer: {
    padding: 12,
    justifyContent: "space-between",
    flexDirection: "row",
    borderBottomWidth: 1
  },
  title: {
    color: "#00033D",
    fontSize: 24,
    fontWeight: "600",
  },
});
export default Navbar;
