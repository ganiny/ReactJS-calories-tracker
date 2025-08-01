/*eslint-disable */
import CaloriesRecordEdit from "../components/edit/CaloriesRecordEdit";
// import RecordList from "./components/calorieRecordSection/RecordList";
import { useEffect, useState, useContext } from "react";
import ListingSection from "../components/calorieRecordSection/ListingSection";
import Modal from "react-modal";
import styles from "./TrackPage.module.css";

export function TrackPage() {
  const [records, setRecords] = useState();
  // const [nextId, setNextId] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function saveRecords() {
    localStorage.setItem("calorieRecords", JSON.stringify(records));
  }

  function loadRecords() {
    const storageRecords = localStorage.getItem("calorieRecords");
    if (storageRecords != null && storageRecords !== "[]") {
      setRecords(
        JSON.parse(storageRecords).map((record) => ({
          ...record,
          date: new Date(record.date),
        }))
      );
    } else {
      setRecords([]);
    }
  }

  useEffect(() => {
    if (!records) {
      loadRecords();
    } else {
      saveRecords();
    }
  }, [records]);

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      border: "none",
      padding: "0",
      borderRadius: "var(--theme-border-radius-smooth)",
    },
    overlay: {
      backgroundColor: "rgba(0,0,0,0.5)",
    },
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const formSubmitHandler = (record) => {
    record.id = crypto.randomUUID();
    record.date = record.date;
    record.calories = parseFloat(record.calories);
    // setNextId(nextId + 1);
    setRecords([record, ...records]);
    handleCloseModal();
  };

  return (
    <div className="App">
      <h1 className={styles.title}>Calorie Tracker</h1>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={handleCloseModal}
        contentLabel="Modal"
        style={customStyles}
      >
        <CaloriesRecordEdit
          onFormClose={handleCloseModal}
          onFormSubmit={formSubmitHandler}
        />
      </Modal>
      <ListingSection allRecords={records} />

      <button className={styles["open-modal-button"]} onClick={handleOpenModal}>
        Track Food
      </button>
    </div>
  );
}
