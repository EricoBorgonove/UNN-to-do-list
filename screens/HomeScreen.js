// imports

import React, {useEffect, useMemo, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { loadData, saveData } from "../utils/storage";
import { SafeAreaView } from "react-native/types_generated/index";

const STORAGE_KEY = "@todo_itens@##$$%*@#$$";

export default function HomeScreen (){
    // variáveis
    const [items, setItems] = useState ([]);


    // Carrega as tarefas salvas
    useEffect (()=>{
        (async ()=> {
            const data = await loadData(STORAGE_KEY);
            if (data) setItems(data);
        })();  // recarrega a lista
    },[]); //  ponto de montagem

    //Salva os dados
    useEffect (()=>{
        saveData(STORAGE_KEY, items);
    }, [items]);

    return (
        <SafeAreaView>
        </SafeAreaView>
    );

}