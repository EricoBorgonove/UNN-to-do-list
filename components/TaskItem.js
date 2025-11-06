import React from "react";
import {View, Text, Pressable, StyleSheet} from "react-native";

export default function TaskItem ({item, onToggle, onDelete, theme}){
    return (
        <Pressable
            onPress={()=> onToggle(item.id)}
            style ={[
                styles.item,
                {
                    borderColor: theme.muted,
                    backgroundColor: item.done ? theme.itemDoneBg : theme.itemBg
                }
            ]}
        >
            <View>
                <Text
                    style={{
                        color: theme.fg,
                        textDecorationLine: item.done ? "line-through" : "none",
                        fontWeight: "600"
                    }}
                >
                    {item.title}
                </Text>
                <Text style={{color: theme.muted, fontSize: 12}}>
                    Prioridade: {item.priority}
                </Text>
            </View>
            <Pressable onPress={()=> onDelete(item.id)}>
                <Text style={{color: theme.fg}}>🗑️</Text>
            </Pressable>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 6,
    },
})