const axios = require("axios");

exports.isHoliday = async (date) => {
  try {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    const response = await axios.get(
      `https://calendarific.com/api/v2/holidays`,
      {
        params: {
          api_key: process.env.CALENDARIFIC_API_KEY,
          country: "IN",
          year
        }
      }
    );

    const holidays = response.data.response.holidays;

    return holidays.some((holiday) => {
      const hDate = new Date(holiday.date.iso);
      return (
        hDate.getDate() === day &&
        hDate.getMonth() === date.getMonth()
      );
    });

  } catch (err) {
    console.error("Holiday API error:", err.message);
    return false;
  }
};