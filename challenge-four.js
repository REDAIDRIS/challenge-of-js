function checkSeason(month) {
  month = month.toLowerCase();

  if (
    month === "december" ||
    month === "january" ||
    month === "february"
  ) {
    return "Winter";
  } else if (
    month === "march" ||
    month === "april" ||
    month === "may"
  ) {
    return "Spring";
  } else if (
    month === "june" ||
    month === "july" ||
    month === "august"
  ) {
    return "Summer";
  } else if (
    month === "september" ||
    month === "october" ||
    month === "november"
  ) {
    return "Autumn";
  } else {
    return "Invalid month";
  }
}


console.log(checkSeason("October"));
