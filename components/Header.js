import React from "react";
import {View, Text, Pressable, StyleSheet} from "react-native";

export default function Header ({dark, setDark, theme}){
    return (
        <View style={styles.header}>
            <Text style={[styles.title, {color: theme.fg}]}>To-Do List</Text>
            <Pressable onPress={()=> setDark(!dark)} style={[styles.btn, {borderColor: theme.muted}]}>
                <Text style={{ color: theme.fg}}> {dark ? "☾": "𖤓"} </Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
        header: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 10,
        },
        title: {fontSize: 24, fontWeight: "bold"},
        btn: {padding: 6, borderWidth: 1, borderRadius: 20},
});