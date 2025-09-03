import { View, StyleSheet, Text } from "react-native"

const CharacterListScreen = () => {
    return(
        <View
            style={styles.container}
        >
            <Text>CharacterListScreen</Text>
        </View>
    )
}

export default CharacterListScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})
