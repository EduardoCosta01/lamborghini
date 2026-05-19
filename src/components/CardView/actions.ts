import { fetchCarById, getMaxCarId } from "../../api/getCars";
import type { Dispatch, SetStateAction } from "react";
import { CarModel } from "./props";

export const loadCarData = async (
    id: number,
    setCarData: Dispatch<SetStateAction<CarModel | null>>
): Promise<CarModel | null> => {
    const car = await fetchCarById(id);

    if (car) {
        setCarData(car);
        return car;
    }

    setCarData(null);
    return null;
};

export const handlePreviousItem = async (
    carData: CarModel | null,
    setCarData: Dispatch<SetStateAction<CarModel | null>>
) => {
    if (!carData || carData.id <= 1) {
        return;
    }

    const car = await fetchCarById(carData.id - 1);

    if (car) {
        setCarData(car);
    }
};

export const handleNextItem = async (
    carData: CarModel | null,
    setCarData: Dispatch<SetStateAction<CarModel | null>>
) => {
    if (!carData || carData.id >= getMaxCarId()) {
        return;
    }

    const car = await fetchCarById(carData.id + 1);

    if (car) {
        setCarData(car);
    }
};
