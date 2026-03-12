import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
    menuContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#ddd',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#aaa',
        width: '100%'
    },
    menuItem: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1565C0' // <-- Coloquei a mesma cor azul do seu texto da Home, sem erro de tema!
    }
});