import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const AddUpdateIncome = ({
  isOverlayOpen,
  setIsOverlayOpen,
  isAddClicked,
  setAllUserIncomeRecords,
  allUserIncomeRecords,
  selectedIncomeRecord,
}) => {
  const [emptyInputFieldsMessage, setEmptyInputFieldMessage] = useState<string>(
    "All fields are required",
  );
  const [anyEmptyInputFields, setAnyEmptyInputFields] =
    useState<boolean>(false);

  //for add section
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number>();
  const [date, setDate] = useState<any>(""); //data type of date

  //for edit section
  const [editTitle, setEditTitle] = useState<any>(
    isAddClicked ? null : selectedIncomeRecord.title,
  );
  const [editDescription, setEditDescription] = useState<any>(
    isAddClicked ? null : selectedIncomeRecord.description,
  );
  const [editAmount, setEditAmount] = useState<any>(
    isAddClicked ? null : selectedIncomeRecord.amount,
  );
  const [editDate, setEditDate] = useState<any>(
    isAddClicked ? null : selectedIncomeRecord.date,
  );

  const handleTitleChange = (event: any) => {
    setTitle(event.target.value);
    setAnyEmptyInputFields(false);
  };
  const handleDescriptionChange = (event: any) => {
    setDescription(event.target.value);
    setAnyEmptyInputFields(false);
  };
  const handleAmountChange = (event: any) => {
    setAmount(event.target.value);
    setAnyEmptyInputFields(false);
  };
  const handleDateChange = (event: any) => {
    setDate(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditTitleChange = (event: any) => {
    setEditTitle(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditDescriptionChange = (event: any) => {
    setEditDescription(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditAmountChange = (event: any) => {
    setEditAmount(event.target.value);
    setAnyEmptyInputFields(false);
  };

  const handleEditDateChange = (event: any) => {
    setEditDate(event.target.value);
    setAnyEmptyInputFields(false);
  };

  function handleAddSubmitButton() {
    //if any input field is empty
    if (
      title === "" ||
      description === "" ||
      amount == undefined ||
      date === ""
    ) {
      setEmptyInputFieldMessage("All fields are required");
      setAnyEmptyInputFields(true);
    }
    //if all input fields are provided
    else {
      if (amount <= 0) {
        setEmptyInputFieldMessage("Amount must be greater than 0");
        setAnyEmptyInputFields(true);
      } else {
        const newIncomeRecord = {
          id: uuidv4(),
          title: title,
          description: description,
          amount: amount,
          date: date,
        };

        const updatedIncomeRecords = [...allUserIncomeRecords];

        updatedIncomeRecords.push(newIncomeRecord);

        setAllUserIncomeRecords(updatedIncomeRecords);

        localStorage.setItem(
          "allUserIncomeRecords",
          JSON.stringify(updatedIncomeRecords),
        );

        setIsOverlayOpen(!isOverlayOpen);

        // setIsIncomeRecordArrayPresent(true)
      }
    }
  }

  function handleEditSubmitButton() {
    //if any input field is empty
    if (
      editTitle === "" ||
      editDescription === "" ||
      editAmount == undefined ||
      editAmount === ""
    ) {
      setEmptyInputFieldMessage("All fields are required");
      setAnyEmptyInputFields(true);
    }
    //if all input fields are provided
    else {
      if (editAmount <= 0) {
        setEmptyInputFieldMessage("Amount must be greater than 0");
        setAnyEmptyInputFields(true);
      } else {
        const newEditIncomeRecord = {
          id: selectedIncomeRecord.id,
          title: editTitle,
          description: editDescription,
          amount: editAmount,
          date: editDate,
        };

        allUserIncomeRecords.map((incomeRecord, index) => {
          if (selectedIncomeRecord.id == incomeRecord.id) {
            allUserIncomeRecords.splice(index, 1, newEditIncomeRecord);
          }
        });

        const updatedIncomeRecords = [...allUserIncomeRecords];

        setAllUserIncomeRecords(updatedIncomeRecords);

        localStorage.setItem(
          "allUserIncomeRecords",
          JSON.stringify(allUserIncomeRecords),
        );

        setIsOverlayOpen(!isOverlayOpen);
      }
    }
  }

  return (
    <div className=" w-screen h-screen flex flex-col justify-center items-center">
      {/* main div containing everything : inner divs */}

      <div className="relative flex flex-col items-center text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl gap-2 md:gap-3  border-2 border-blue-900 rounded-2xl bg-blue-50 m-2 py-5">
        <h1 className="font-bold text-blue-950 text-xl md:text-3xl px-3">
          {" "}
          {isAddClicked ? "Add new" : "Update"} income record
        </h1>

        <div className="px-3">
          {anyEmptyInputFields && (
            <div className="w-full flex flex-col">
              <div className="text-center border-2 border-red-600 bg-red-50 text-red-600 px-2 py-1 mx-2 rounded-sm text-sm">
                {emptyInputFieldsMessage}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between m-1">
            <label htmlFor="title" className="font-bold text-blue-950">
              Title:
            </label>
            {isAddClicked ? (
              <input
                type="text"
                name="title"
                id="title"
                placeholder="title/source"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={title}
                onChange={handleTitleChange}
              />
            ) : (
              <input
                type="text"
                name="title"
                id="title"
                placeholder="title/source"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editTitle}
                onChange={handleEditTitleChange}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="description" className="font-bold text-blue-950">
              Description:
            </label>
            {isAddClicked ? (
              <input
                type="text"
                name="description"
                id="description"
                placeholder="description"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={description}
                onChange={handleDescriptionChange}
              />
            ) : (
              <input
                type="text"
                name="description"
                id="description"
                placeholder="description"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editDescription}
                onChange={handleEditDescriptionChange}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="amount" className="font-bold text-blue-950">
              Amount:
            </label>

            {isAddClicked ? (
              <input
                type="number"
                name="amount"
                id="amount"
                placeholder="amount"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={amount}
                onChange={handleAmountChange}
              />
            ) : (
              <input
                type="number"
                name="amount"
                id="amount"
                placeholder="amount"
                className="text-center border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editAmount}
                onChange={handleEditAmountChange}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 2xl:gap-7 m-1.5">
            <label htmlFor="date" className="font-bold text-blue-950">
              Date:
            </label>
            {isAddClicked ? (
              <input
                type="date"
                name="date"
                id="date"
                className="w-[216px] sm:w-[252.8px] md:w-[312px] border-2 bg-blue-50 rounded-sm md:text-xl"
                value={date}
                onChange={handleDateChange}
              />
            ) : (
              <input
                type="date"
                name="date"
                id="date"
                className="w-[216px] sm:w-[252.8px] md:w-[312px] border-2 bg-blue-50 rounded-sm md:text-xl"
                value={editDate}
                onChange={handleEditDateChange}
              />
            )}
          </div>
        </div>

        <div className="flex flex-col items-center font-bold text-blue-950">
          {isAddClicked ? (
            <button
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
              onClick={handleAddSubmitButton}
            >
              {isAddClicked ? "Add new" : "Update"} income record
            </button>
          ) : (
            <button
              className="rounded-xl px-2 bg-blue-900 text-white text-base my-2 md:text-xl border-2 border-black"
              onClick={handleEditSubmitButton}
            >
              {isAddClicked ? "Add new" : "Update"} income record
            </button>
          )}

          <button
            onClick={() => setIsOverlayOpen(!isOverlayOpen)}
            className="w-fit rounded-xl px-2 bg-red-100 border-2 border-red-600 text-red-600 text-base my-2 md:text-xl"
          >
            Cancel
          </button>
        </div>

        <button
          onClick={() => {
            setIsOverlayOpen(!isOverlayOpen);
          }}
        >
          <img
            src="src/assets/close.png"
            alt="Add"
            className="absolute right-2 top-2 w-4 sm:w-5 md:w-6 lg:w-7 xl:w-8 2xl:w-9 rounded-full"
          />
        </button>
      </div>
    </div>
  );
};

export default AddUpdateIncome;
