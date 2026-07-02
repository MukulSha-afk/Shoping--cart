// import {Counter} from './components/counter'
import React from 'react';
import { increment } from '../redux/Slices/CounterSlice';
const Counter = () => {
    // agar kisi slice ke andar koi bhi state ko access karna hai to useSelector ka use karenge
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <div>
            <button onClick={()=>dispatch(increment)}>
                Increment
            </button>
            <br>
            </br>
            <div>{count}</div>
            <br>
            </br>
            <button>
                Decrement
            </button>
        </div>
    )
}