import './InputCheckBox.scss'
    ;
const InputCheckBox = ({ setInputSaveData, text, inputSaveData }) => {

    return (
        <div className="checkbox__Confirm__User">
            <input
                type="checkbox"
                onChange={(e) =>
                    setInputSaveData(() => e.target.checked)
                }
                checked={inputSaveData}
            />
            <p>{text}</p>
        </div>
    )
}

export default InputCheckBox;