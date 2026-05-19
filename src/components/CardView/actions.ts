import { fetchGetCarData } from "../../api/getCars"
import type { Dispatch, SetStateAction } from "react"
import { CarModel } from "./props"

export const loadCarData = async (
    id: number,
    setCarData: Dispatch<SetStateAction<CarModel | null>>
): Promise<CarModel | null> => {
    const response = await fetchGetCarData(id);

    try {
        if (response) {
            setCarData(response);
            return response;
        }

        return null;
    } catch (error) {
        console.error("Erro ao carregar dados do carro:", error);
        setCarData(null);
        return null;
    }
}




export const handlePreviousItem = async (
    carData: CarModel | null,
    setCarData: Dispatch<SetStateAction<CarModel | null>>
) => {
    try {
        let response = null;

        if (carData && carData.id > 1) {
            response = await fetchGetCarData(carData.id - 1);
        }

        if (response) {
            setCarData(response);
        }
    } catch (error) {
        console.error("Erro ao carregar dados do carro:", error);
        setCarData(null);
    }
}

export const handleNextItem = async (
    carData: CarModel | null,
    setCarData: Dispatch<SetStateAction<CarModel | null>>
) => {
    try {
        let response = null;

        if (carData && carData.id <= 10) { 
            response = await fetchGetCarData(carData.id + 1);
        }

        if (response) {
            setCarData(response);
        }
    } catch (error) {
        console.error("Erro ao carregar dados do carro:", error);
        setCarData(null);
    }
}

