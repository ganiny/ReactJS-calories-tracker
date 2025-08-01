/*eslint-disable */
import { AppContext } from "../../AppContext";
import styles from "./ListingSection.module.css";
import RecordList from "./RecordList";
import { useContext } from "react";
// import AppContext from "../../app-context";
function ListingSection({ allRecords }) {
  // const [user, setUser] = useState({});
  // const [filteredRecords, setFilteredRecords] = useState([]);
  let { currentDate, currentDateString, setCurrentDate } = useContext(AppContext);

  const dateChangeHandler = (event) => {
    setCurrentDate(event.target.value);
  };

  let dateFilter;
  if (allRecords) {
    dateFilter = allRecords.filter((record) => {
      return (
        record.date.toISOString().substring(0, 10) ===
        currentDate.toISOString().substring(0, 10)
      );
    });
  } else {
    dateFilter = [];
  }

  // useEffect(() => {
  //   const timeoutId = setTimeout(() => {
  //     setFilteredRecords(dateFilter);
  //   },5000);

  //   return () => clearTimeout(timeoutId);
  // }, [currentDate]);

  // const getUser = async () => {
  //   const response = await fetch(
  //     "https://random-data-api.com/api/users/random_user?"
  //   );
  //   const data = await response.json();
  //   setUser({
  //     id: data.id,
  //     firstName: data["first_name"],
  //     lastName: data["last_name"],
  //   });
  // };

  // useEffect(() => {
  //   getUser();
  // }, []);
  return (
    <>
      <label className={styles["listing-picker-label"]} htmlFor="listingDate">
        Select Date
      </label>
      <input
        type="date"
        className={styles["listing-picker-input"]}
        id="listingDate"
        value={currentDateString}
        onChange={dateChangeHandler}
      />
      <RecordList records={dateFilter.length > 0 ? dateFilter : allRecords} />
      {/* <div>
          <p>{user.id}</p>
          <p>{user.firstName}</p>
          <p>{user.lastName}</p>
        </div> */}
    </>
  );
}

export default ListingSection;
