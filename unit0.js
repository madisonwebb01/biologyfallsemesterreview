// UNIT 0: The Nature of Science
// Source: 0.6 / 0.8 Measures of Central Tendency notes, Unit 0 Study Guide.
window.BANK_UNIT0 = {
  id: "unit0",
  name: "Unit 0: The Nature of Science",
  questions: [
  {
    n: 1,
    topic: "Mean",
    stem: "A student measures five pine needles and records their lengths in centimeters:<br><b>12, 15, 11, 14, 13</b><br><b>What is the mean of this data set?</b>",
    opts: [
      ["11 cm", 0, "That is the smallest value in the set, not the average of all five."],
      ["13 cm", 1, "Correct. The five values add to 65, and 65 divided by 5 is 13."],
      ["13.5 cm", 0, "Check the division. The total is 65 and there are 5 values, which gives exactly 13."],
      ["65 cm", 0, "That is the sum of all five values. The mean is the sum divided by how many values there are."]
    ]
  },
  {
    n: 2,
    topic: "Median",
    stem: "A data set has an even number of values:<br><b>8, 11, 14, 15, 19, 21</b><br><b>What is the median?</b>",
    opts: [
      ["14", 0, "That is only one of the two middle values. With an even count you need both."],
      ["14.5", 1, "Correct. With six values there is no single middle number, so you average the two middle ones: 14 plus 15 is 29, divided by 2 is 14.5."],
      ["15", 0, "That is the other middle value. Neither one alone is the median when the count is even."],
      ["14.67", 0, "This looks like the mean rather than the median. The median comes from the position of the values, not from adding them all up."]
    ]
  },
  {
    n: 3,
    topic: "Mode",
    stem: "A student records the number of leaves on seven seedlings:<br><b>7, 9, 9, 12, 13, 9, 15</b><br><b>What is the mode?</b>",
    opts: [
      ["9", 1, "Correct. The mode is the value that appears most often, and 9 shows up three times."],
      ["12", 0, "12 appears only once in the set. The mode is the value that shows up most often, which is 9."],
      ["10.6", 0, "That is roughly the mean. The mode is about frequency, not about averaging."],
      ["8", 0, "That is the range, the difference between 15 and 7."]
    ]
  },
  {
    n: 4,
    topic: "Range",
    stem: "A data set contains:<br><b>22, 35, 19, 47, 28</b><br><b>What is the range?</b>",
    opts: [
      ["19", 0, "That is the smallest value in the set. The range is a distance, not a single data point."],
      ["28", 1, "Correct. Range is the largest value minus the smallest: 47 minus 19 is 28."],
      ["30.2", 0, "That is the mean. The range describes the spread from lowest to highest instead."],
      ["47", 0, "That is the largest value. You still need to subtract the smallest to get the spread."]
    ]
  },
  {
    n: 5,
    topic: "Outliers",
    stem: "A data set is <b>20, 21, 22, 23, 94</b>. The mean is 36 but the median is 22.<br><b>Why are they so far apart?</b>",
    opts: [
      ["The data set has too few values for a mean to be calculated", 0, "A mean can be calculated from any number of values. Five is plenty."],
      ["One unusually high value pulls the mean up, while the median is not affected the same way", 1, "Correct. The mean uses every value, so 94 drags it upward. The median only depends on position, so it stays at the middle value."],
      ["The median was calculated incorrectly", 0, "With five values in order, the median is the third one, which is 22. That is right."],
      ["The data set has no mode, so the mean is unreliable", 0, "Having no repeated value does not affect the mean at all. The gap here comes from the extreme value."]
    ]
  },
  {
    n: 6,
    topic: "Normal distribution",
    stem: "A graph of a class data set is perfectly symmetrical, with the lump of data in the middle and equal tails on both sides.<br><b>What distribution is this?</b>",
    opts: [
      ["Normal distribution", 1, "Correct. A normal distribution is a perfectly symmetrical distribution, with the data balanced on either side of the center."],
      ["Positively skewed distribution", 0, "A positive skew has the lump of data at the start, with a tail stretching off to one side. It is not symmetrical."],
      ["Negatively skewed distribution", 0, "A negative skew has the lump of data following the tail, so the two sides do not match."],
      ["No distribution, because the data is evenly spread", 0, "Symmetry is itself a distribution pattern. Every data set has a distribution."]
    ]
  },
  {
    n: 7,
    topic: "Negative skew",
    stem: "A class measures leaf lengths. Most of the leaves are long, but a few very short ones stretch a tail out to the left of the graph, so the lump of data follows the tail.<br><b>What distribution is this?</b>",
    opts: [
      ["Normal distribution", 0, "A normal distribution is perfectly symmetrical. A tail on only one side breaks that symmetry."],
      ["Positively skewed distribution", 0, "In a positive skew the lump of data sits at the start, with the tail trailing after it. Here the order is reversed."],
      ["Negatively skewed distribution", 1, "Correct. In a negative skew the lump of data follows the tail, which is exactly what happens when a few low values trail off to the left."],
      ["Standard deviation", 0, "Standard deviation measures how spread out the values are from the mean. It is not a distribution shape."]
    ]
  },
  {
    n: 8,
    topic: "Positive skew",
    stem: "On a graph of student heights, the lump of data sits at the start and a long tail stretches out to the right.<br><b>What distribution is this?</b>",
    opts: [
      ["Positively skewed distribution", 1, "Correct. A positive skew has the lump of data at the start, with the tail stretching away from it."],
      ["Negatively skewed distribution", 0, "In a negative skew the lump follows the tail rather than coming first."],
      ["Normal distribution", 0, "A normal distribution is symmetrical, so it has no single long tail on one side."],
      ["Standard deviation", 0, "Standard deviation measures how spread out values are from the mean. It is not a distribution shape."]
    ]
  },
  {
    n: 9,
    topic: "Standard deviation",
    stem: "Two classes take the same test and both have a mean of 80. In Class A almost every score sits between 77 and 83. In Class B scores run from 45 to 100.<br><b>Which class has the larger standard deviation?</b>",
    opts: [
      ["Class A, because its scores are closer to the mean", 0, "Scores close together give a SMALL standard deviation. Class A is the tightly clustered one."],
      ["Class B, because its scores vary much more from the mean", 1, "Correct. A large standard deviation means the numbers are spread out and values vary a lot from the mean."],
      ["They are the same, because both classes have the same mean", 0, "Two data sets can share a mean and still be spread very differently. That spread is exactly what standard deviation measures."],
      ["Neither, because standard deviation only applies to normal distributions", 0, "Standard deviation can be calculated for any data set, whatever its shape."]
    ]
  },
  {
    n: 10,
    topic: "Standard deviation",
    stem: "<b>What does standard deviation tell you about a data set?</b>",
    opts: [
      ["Which value appears most frequently", 0, "That is the mode. Standard deviation says nothing about how often a particular value occurs."],
      ["How spread out the values are from the mean", 1, "Correct. A small standard deviation means the numbers are close together near the mean, and a large one means they vary a lot."],
      ["The difference between the largest and smallest value", 0, "That is the range. The range uses only two values, while standard deviation accounts for the whole set."],
      ["The middle value of the data set", 0, "That is the median, which is about position rather than spread."]
    ]
  },
  {
    n: 11,
    topic: "Box and whisker plot",
    stem: "A box and whisker plot is drawn for a data set.<br><b>What does the vertical line inside the box represent?</b>",
    opts: [
      ["The mean", 0, "The mean is not shown by the line in the box. In DataClassroom the mean appears as a dot instead."],
      ["The median", 1, "Correct. The vertical line inside the box marks the median, which is how your study guide says to read the median off a graph."],
      ["The mode", 0, "The mode is not marked on a box and whisker plot at all."],
      ["The standard deviation", 0, "Standard deviation is not shown by the box. In DataClassroom it is the blue line."]
    ]
  },
  {
    n: 12,
    topic: "Box and whisker plot",
    stem: "On a box and whisker plot, Quartile 1 is at a value of 18.<br><b>What does that tell you?</b>",
    opts: [
      ["18 is the smallest value in the data set", 0, "The smallest value sits at the end of the lower whisker, not at Quartile 1."],
      ["25% of the values in the set are lower than 18", 1, "Correct. Quartile 1 is the point below which a quarter of the data falls."],
      ["75% of the values in the set are lower than 18", 0, "That describes Quartile 3, which sits at the other end of the box."],
      ["18 is the median of the data set", 0, "The median is the line inside the box. Quartile 1 is the lower edge of the box."]
    ]
  },
  {
    n: 13,
    topic: "Box and whisker plot",
    stem: "A box and whisker plot shows Quartile 3 at a value of 31.<br><b>What does that tell you?</b>",
    opts: [
      ["75% of the values in the set are lower than 31", 1, "Correct. Quartile 3 is the point below which three quarters of the data falls."],
      ["25% of the values in the set are lower than 31", 0, "That is what Quartile 1 tells you, at the lower edge of the box."],
      ["31 is the largest value in the data set", 0, "The largest value sits at the end of the upper whisker, beyond Quartile 3."],
      ["31 values in the set are above the median", 0, "Quartile 3 is a value on the scale, not a count of how many data points there are."]
    ]
  },
  {
    n: 14,
    topic: "Box and whisker plot",
    stem: "A box and whisker plot has its lower whisker ending at <b>12</b> and its upper whisker ending at <b>40</b>.<br><b>What is the range of this data set?</b>",
    opts: [
      ["12", 0, "That is the smallest value. The range is the distance between the smallest and largest."],
      ["26", 0, "Check the subtraction. 40 minus 12 is 28, not 26."],
      ["28", 1, "Correct. The whiskers mark the smallest and largest values, so the range is 40 minus 12, which is 28."],
      ["40", 0, "That is the largest value on its own. You still have to subtract the smallest."]
    ]
  },
  {
    n: 15,
    topic: "Reading graphs",
    stem: "A graph tracks two populations over time. In 2013 the elk line sits at about 4,000 and the wolf line sits at about 1,100. In every year shown, the elk line is above the wolf line.<br><b>In which years was the wolf population greater than the elk population?</b>",
    opts: [
      ["2013, because that is when the wolf population peaked", 0, "A peak for one line does not mean it passed the other. The elk line is still well above it in 2013."],
      ["No years, because the elk line stays above the wolf line throughout", 1, "Correct. Comparing two lines means checking which is higher, and the elk line is above the wolf line in every year shown."],
      ["Every year, because wolves prey on elk", 0, "What you know about predators does not override what the graph shows. Read the lines."],
      ["The graph does not give enough information to tell", 0, "It does. Both lines are plotted across the same years, so you can compare them directly at any point."]
    ]
  },
  {
    n: 16,
    topic: "Box and whisker plot",
    fig: "leafStats",
    stem: "A class measured 63 leaves. The results are shown below as a histogram with a box plot above it.<br><b>What is the median leaf length?</b>",
    opts: [
      ["42 mm", 0, "42 is the left edge of the box, which is Quartile 1. The median is the line inside the box."],
      ["46 mm", 1, "Correct. The median is the heavy line drawn inside the box, which sits at 46 mm."],
      ["50 mm", 0, "50 is the dot, which marks the mean. The mean and the median are not the same, and in a skewed set they sit apart."],
      ["53 mm", 0, "53 is the right edge of the box, which is Quartile 3."]
    ]
  },
  {
    n: 17,
    topic: "Interquartile range",
    fig: "leafStats",
    stem: "On the box plot above, Quartile 1 sits at 42 mm and Quartile 3 sits at 53 mm.<br><b>What is the IQR (interquartile range) of this data set?</b>",
    opts: [
      ["11 mm", 1, "Correct. The IQR is Quartile 3 minus Quartile 1, so 53 minus 42 gives 11 mm."],
      ["46 mm", 0, "46 mm is the median, the line inside the box. The IQR is the width of the box, not the line in it."],
      ["95 mm", 0, "That adds the two quartiles together. The IQR is a distance, so the quartiles get subtracted."],
      ["46 mm to 76 mm", 0, "That runs from the median out to the largest value. The IQR is measured between the two quartiles only."]
    ]
  },
  {
    n: 18,
    topic: "Interquartile range",
    stem: "<b>What does the IQR tell you about a data set?</b>",
    opts: [
      ["The distance between the largest and smallest values", 0, "That is the range. The range uses the two whisker ends, while the IQR uses only the box."],
      ["How spread out the middle half of the data is", 1, "Correct. A quarter of the data sits below Quartile 1 and a quarter above Quartile 3, so the box holds the middle 50% and the IQR measures its width."],
      ["The value that appears most often", 0, "That is the mode, which a box plot does not show at all."],
      ["How far each value sits from the mean on average", 0, "That is closer to standard deviation. The IQR is built from quartiles and ignores the mean entirely."]
    ]
  },
  {
    n: 19,
    topic: "Positive skew",
    fig: "leafStats",
    stem: "Look at the shape of the histogram above, and at where the mean sits compared with the median.<br><b>How is this data set distributed?</b>",
    opts: [
      ["Normal distribution", 0, "A normal distribution is perfectly symmetrical, and the mean and median land in the same place. Here the bars pile up on the left and the mean sits to the right of the median."],
      ["Positively skewed distribution", 1, "Correct. The lump of data is at the start and a long tail stretches to the right, which also pulls the mean above the median."],
      ["Negatively skewed distribution", 0, "In a negative skew the lump follows the tail, so the tail would stretch to the left and the mean would sit below the median. Both are the other way round here."],
      ["There is no distribution, because the bars are uneven", 0, "Uneven bars are what a distribution looks like. Every data set has a shape, and this one has a clear peak with a tail."]
    ]
  }
  ]
};
