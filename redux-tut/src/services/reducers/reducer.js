import { ADD_TO_CART } from "../constants"
import { REMOVE_FROM_CART } from "../constants"

const initialState = {
    cardData: []
}

export default function cardItems(state = initialState, action) {
    switch (action.type) {
        case ADD_TO_CART:
            // console.warn("reducer called", action.payload);
            return {
                ...state,
                cardData: [...state.cardData, action.payload]
            }
        case REMOVE_FROM_CART:
            return {
                ...state,
                cardData: state.cardData.filter(item => item.id !== action.payload)
            }
        default:
            return state
    }
}
