import React, { useState, useEffect } from 'react';
import { View, Text, Button, Image } from 'react-native';

import { styles } from './styles';
import Logo from '../../../assets/logo.png';
import Divider from '../Divider';
import { CAR_ASSETS_BASE_URL } from '../../Constants/car';
import BuyButton from '../buyBuntton';
import { CarModel } from './props';
import { handleNextItem, handlePreviousItem, loadCarData } from './actions';


export default function CardView() {

    const [carData, setCarData] = useState<CarModel | null>(null);

    useEffect(() => {
        (async () => {
            const response = await loadCarData(1, setCarData);
            //console.log(response);
        })();
    }, [])

    const renderLogoBox = () => {
        return (
            <View style={styles.logoContainer}>
                <Image style={styles.imageLogo} source={Logo}/>
            </View>
        )
    };

    const renderCarDetails = () => {
        return (
            <View style={{alignItems: 'center'}}>
                <Text style={styles.carBrand}>Lamborghini</Text>
                <Text style={styles.carName}>{carData?.carName}</Text>
            </View>
        )
    }

    const renderCarImage = () => {
        return (
            <Image
                style={styles.image}
                source={{
                    uri: `${CAR_ASSETS_BASE_URL}${carData?.id}.png`
                }}
            />
        )
    }
    
    const renderPriceControl = () => (
        <View style={styles.priceLabelContainer}>
            <Button
                title="<<"
                color="#01A6B3"
                onPress={() => {
                    //console.log('prev pressed', carData);
                    handlePreviousItem(carData, setCarData);
                }}
                disabled={!carData || carData.id <= 1}
            />
            <Text style={styles.priceLabel}>{carData?.price}</Text>
            <Button
                title=">>"
                color="#01A6B3"
                onPress={() => {
                    //console.log('next pressed', carData);
                    handleNextItem(carData, setCarData);
                }}
                disabled={!carData || carData.id >= 10}
            />
        </View>
    )

    return (
        <View style={styles.imageContainer}>
            {renderLogoBox()}
            
            <Divider />
            
            {renderCarDetails()}

            {renderCarImage()}

            <Divider />

            <BuyButton/>

            {renderPriceControl()}
        </View>
    );
}