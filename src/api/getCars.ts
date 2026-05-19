import axios from "axios";
import { CarModel } from "../components/CardView/props";
import { CAR_API_BASE_URL } from "../Constants/car";

interface ApiResponse {
    cars: CarModel[];
}

let cachedCars: CarModel[] | null = null;

const fetchAllCars = async (): Promise<CarModel[]> => {
    if (cachedCars) {
        return cachedCars;
    }

    const response = await axios.get<ApiResponse>(CAR_API_BASE_URL);
    cachedCars = response.data.cars;
    return cachedCars;
};

export const getMaxCarId = (): number => {
    if (!cachedCars?.length) {
        return 10;
    }

    return Math.max(...cachedCars.map((car) => car.id));
};

export const fetchCarById = async (id: number): Promise<CarModel | null> => {
    try {
        const cars = await fetchAllCars();
        return cars.find((car) => car.id === id) ?? null;
    } catch (error) {
        console.error("Erro ao buscar dados da api:", error);
        return null;
    }
};
