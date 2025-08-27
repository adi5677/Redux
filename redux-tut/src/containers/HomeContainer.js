import {connect} from 'react-redux'
import Home from "../components/home";
import {addToCart} from '../services/actions/action'
// import cardItems from '../services/reducers/reducer';

const mapStateToProps = state => ({
  cardItems:state.cardItems.cardData
})

const mapDispatchToProps = (dispatch) => {
  return {
    addToCart: (item) => dispatch(addToCart(item))
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Home);

