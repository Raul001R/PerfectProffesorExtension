console.log("background worker loaded");



chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
const options = {
    method : "POST",
    headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                query:
                "query NewSearchTeachersQuery(\n  $query: TeacherSearchQuery!\n  $count: Int\n  $includeCompare: Boolean!\n) {\n  newSearch {\n    teachers(query: $query, first: $count) {\n      didFallback\n      edges {\n        cursor\n        node {\n          id\n          legacyId\n          firstName\n          lastName\n          department\n          departmentId\n          school {\n            legacyId\n            name\n            id\n          }\n          ...CompareProfessorsColumn_teacher @include(if: $includeCompare)\n        }\n      }\n    }\n  }\n}\n\nfragment CompareProfessorsColumn_teacher on Teacher {\n  id\n  legacyId\n  firstName\n  lastName\n  school {\n    legacyId\n    name\n    id\n  }\n  department\n  departmentId\n  avgRating\n  avgDifficulty\n  numRatings\n  wouldTakeAgainPercentRounded\n  mandatoryAttendance {\n    yes\n    no\n    neither\n    total\n  }\n  takenForCredit {\n    yes\n    no\n    neither\n    total\n  }\n  ...NoRatingsArea_teacher\n  ...RatingDistributionWrapper_teacher\n}\n\nfragment NoRatingsArea_teacher on Teacher {\n  lastName\n  ...RateTeacherLink_teacher\n}\n\nfragment RateTeacherLink_teacher on Teacher {\n  legacyId\n  numRatings\n  lockStatus\n}\n\nfragment RatingDistributionChart_ratingsDistribution on ratingsDistribution {\n  r1\n  r2\n  r3\n  r4\n  r5\n}\n\nfragment RatingDistributionWrapper_teacher on Teacher {\n  ...NoRatingsArea_teacher\n  ratingsDistribution {\n    total\n    ...RatingDistributionChart_ratingsDistribution\n  }\n}\n",
            variables: {query: {text: message, schoolID: "U2Nob29sLTEwODI="}, count: 10, includeCompare: false},
            operationName: "NewSearchTeachersQuery"
            })
};
const response = await fetch("https://www.ratemyprofessors.com/graphql",options);
const data = await response.json();
 console.log(data);
})