import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    imageContainer: {
        flex: 1,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: 8,
    },

    centerContent: {
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
    },

    feedbackText: {
        color: "#fff",
        marginTop: 12,
        fontSize: 16,
    },

    errorText: {
        color: "#fff",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 16,
    },

    logoContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: 200,
    },

    imageLogo: {
        flex: 1,
        width: "65%",
        resizeMode: "contain",
    },

    carDetails: {
        alignItems: "center",
    },

    carBrand: {
        color: "#fff",
        fontWeight: "400",
        fontSize: 18,
        fontStyle: "italic",
    },

    carName: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
    },

    carYear: {
        color: "#01A6B3",
        fontSize: 16,
        marginTop: 4,
    },

    image: {
        flex: 1,
        marginBottom: 10,
        width: "100%",
        height: "100%",
        resizeMode: "contain",
    },

    priceLabelContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        paddingBottom: 10,
        alignItems: "center",
        marginTop: 10,
    },

    priceLabel: {
        color: "#fff",
        fontSize: 22,
    },
});
