import { AppContext } from './AppContext';
import { doctors } from '../assets/assets';

export const AppContextProvider = (props) => {
   const currencySymbol = 'Rs.'
    const value = {
        doctors,currencySymbol
    };
    
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};