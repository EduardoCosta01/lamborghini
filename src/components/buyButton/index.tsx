import { Alert, Text, TouchableOpacity, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./style";

export default function BuyButton() {
    const handlePress = () => {
        Alert.alert(
            "Compra",
            "Funcionalidade de compra em breve. Este é um projeto demonstrativo."
        );
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.button}
                onPress={handlePress}
                accessibilityRole="button"
                accessibilityLabel="Comprar este veículo"
            >
                <AntDesign
                    style={styles.icon}
                    name="shopping-cart"
                    size={24}
                    color="white"
                />
                <Text style={styles.buttonText}>Buy This</Text>
            </TouchableOpacity>
        </View>
    );
}
