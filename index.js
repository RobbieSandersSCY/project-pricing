/**
 * @param {number} cost - original cost of a project
 * @param {number} discount - percentage (e.g. 0.1 for 10% off)
 * @returns {number} the final cost after applying the discount
 */
function applyDiscount(cost, discount) {
  return cost * (1 - discount);
}

/**
 * | Size   | Estimated Time  |
 * | ---    | ---             |
 * | Tiny   | 3 days          |
 * | Small  | 15 days         |
 * | Medium | 6 weeks         |
 * | Large  | 12 weeks        |
 *
 * @param {string} size - "tiny", "small", "medium", or "large"
 * @returns {number} the number of hours the project is estimated to take
 */
function estimateHours(size) {
  const DAYS = 8;
  const WEEKS = 40;


  if (size === "tiny") {
    return 3 * DAYS;
  } else if (size === "small") {
    return 15 * DAYS;
  } else if (size === "medium") {
    return 6 * WEEKS;
  } else if (size === "large") {
    return 12 * WEEKS;
  }
}

/**
 * @param {string} size - "tiny", "small", "medium", or "large"
 * @param {number} rate - hourly rate
 * @param {boolean} isVip - checks card status
 * @param {number} hours - estimated amount of work
 * @return {number} final cost after calcs
 */
function calculateProjectCost(size, rate, isVip) {
  const hours = estimateHours(size);
  const subtotal = hours * rate;
  const VIP_DISCOUNT = 0.1;

  if (isVip) {
    return applyDiscount(subtotal, VIP_DISCOUNT);
  } else {
    console.log(subtotal)
    return subtotal;
  }
}
const projectCost = calculateProjectCost("large",40,true);
// .toLocalString() converts number to string with commas in place per users location
console.log(`$${projectCost.toLocaleString()}`);
