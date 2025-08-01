/*eslint-disable */

function ClickCounter({setClickCounter}) {
    const onclickHandler = () => {
        setClickCounter(previousValue => previousValue + 1);
    };
    return(
        <button type="button" onClick={onclickHandler}>
            Click Me
        </button>
    );
}

export default ClickCounter;