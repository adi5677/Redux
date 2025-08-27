import {connect} from 'react-redux'
import Header from '../components/Header'
// import cardItems from '../services/reducers/reducer';

const mapStateToProps = state => ({
  cardItems:state.cardItems.cardData
})

const mapDispatchToProps = dispatch => ({

})

export default connect(mapStateToProps, mapDispatchToProps)(Header);

