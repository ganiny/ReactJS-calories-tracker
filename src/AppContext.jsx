/*eslint-disable */

import { createContext, useState } from "react";

export const AppContext =  createContext({
    currentDate: new Date(),
    setCurrentDate: (val) => {},
    totalCalories: 0,
    setTotalCalories: (val) => {},
    currentDateString: "",
    isDateValid: false,
});

function AppContextProvider({ children }) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [totalCalories, setTotalCalories] = useState(0);
    const updateCurrentDate = (stringDate) => {
        setCurrentDate(new Date(stringDate));
    };
    const currentDateString = !!currentDate ?currentDate.toISOString().substring(0, 10):"";
    return (
        <AppContext.Provider
            value={{
                currentDate,
                setCurrentDate: updateCurrentDate,
                totalCalories,
                setTotalCalories,
                currentDateString,
                isDateValid: !!currentDateString,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export default AppContextProvider;