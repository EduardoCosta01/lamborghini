import React, { useState, useEffect } from "react";
import {
    ActivityIndicator,
    Button,
    Image,
    Text,
    View,
} from "react-native";

import { styles } from "./styles";
import Logo from "../../../assets/logo.png";
import Divider from "../Divider";
import BuyButton from "../buyButton";
import { CAR_ASSETS_BASE_URL } from "../../Constants/car";
import { getMaxCarId } from "../../api/getCars";
import { CarModel } from "./props";
import { handleNextItem, handlePreviousItem, loadCarData } from "./actions";

export default function CardView() {
    const [carData, setCarData] = useState<CarModel | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [maxCarId, setMaxCarId] = useState(10);

    useEffect(() => {
        (async () => {
            setLoading(true);
            setError(null);

            const car = await loadCarData(1, setCarData);

            if (car) {
                setMaxCarId(getMaxCarId());
            } else {
                setError("Não foi possível carregar os veículos. Verifique sua conexão.");
            }

            setLoading(false);
        })();
    }, []);

    const renderLogoBox = () => (
        <View style={styles.logoContainer}>
            <Image style={styles.imageLogo} source={Logo} />
        </View>
    );

    const renderCarDetails = () => (
        <View style={styles.carDetails}>
            <Text style={styles.carBrand}>Lamborghini</Text>
            <Text style={styles.carName}>{carData?.carName}</Text>
            {carData?.releaseYear ? (
                <Text style={styles.carYear}>{carData.releaseYear}</Text>
            ) : null}
        </View>
    );

    const renderCarImage = () => {
        if (!carData) {
            return null;
        }

        return (
            <Image
                style={styles.image}
                source={{ uri: `${CAR_ASSETS_BASE_URL}${carData.id}.png` }}
            />
        );
    };

    const renderPriceControl = () => (
        <View style={styles.priceLabelContainer}>
            <Button
                title="<<"
                color="#01A6B3"
                onPress={() => handlePreviousItem(carData, setCarData)}
                disabled={!carData || carData.id <= 1}
            />
            <Text style={styles.priceLabel}>{carData?.price}</Text>
            <Button
                title=">>"
                color="#01A6B3"
                onPress={() => handleNextItem(carData, setCarData)}
                disabled={!carData || carData.id >= maxCarId}
            />
        </View>
    );

    if (loading) {
        return (
            <View style={[styles.imageContainer, styles.centerContent]}>
                <ActivityIndicator size="large" color="#01A6B3" />
                <Text style={styles.feedbackText}>Carregando veículos...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={[styles.imageContainer, styles.centerContent]}>
                <Text style={styles.errorText}>{error}</Text>
                <Button
                    title="Tentar novamente"
                    color="#01A6B3"
                    onPress={async () => {
                        setLoading(true);
                        setError(null);
                        const car = await loadCarData(1, setCarData);
                        if (car) {
                            setMaxCarId(getMaxCarId());
                        } else {
                            setError("Não foi possível carregar os veículos. Verifique sua conexão.");
                        }
                        setLoading(false);
                    }}
                />
            </View>
        );
    }

    return (
        <View style={styles.imageContainer}>
            {renderLogoBox()}
            <Divider />
            {renderCarDetails()}
            {renderCarImage()}
            <Divider />
            <BuyButton />
            {renderPriceControl()}
        </View>
    );
}
