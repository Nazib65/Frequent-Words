import React, { Component } from "react";
import "./App.css";
import * as d3 from "d3"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { wordFrequency: [] };
  }
  componentDidMount() {
    this.renderChart();
  }

  componentDidUpdate() {
    this.renderChart();
  }

  getWordFrequency = (text) => {
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "at", "for", "with", "about", "as", "by", "to", "of", "from", "that", "which", "who", "whom", "this", "these", "those", "it", "its", "they", "their", "them", "we", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "theirs", "I", "me", "my", "myself", "you", "your", "yourself", "yourselves", "was", "were", "is", "am", "are", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "as", "if", "each", "how", "which", "who", "whom", "what", "this", "these", "those", "that", "with", "without", "through", "over", "under", "above", "below", "between", "among", "during", "before", "after", "until", "while", "of", "for", "on", "off", "out", "in", "into", "by", "about", "against", "with", "amongst", "throughout", "despite", "towards", "upon", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "doesn't", "didn't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't", "mustn't", "needn't", "daren't", "hasn't", "haven't", "hadn't"]);
    const words = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=_`~()]/g, "").replace(/\s{2,}/g, " ").split(" ");
    const filteredWords = words.filter(word => !stopWords.has(word));
    return Object.entries(filteredWords.reduce((freq, word) => {
      freq[word] = (freq[word] || 0) + 1;
      return freq;
    }, {}));
  }


  renderChart() {
    const data = this.state.wordFrequency.sort((a, b) => b[1] - a[1]).slice(0, 5)
    console.log(data)
    // your code here
    const svgWidth = 1000;
    const svgHeight = 400;

    const svg = d3.select(".svg_parent")
      .attr("width", svgWidth)
      .attr("height", svgHeight);

    if (data.length === 0) {
      svg.selectAll("text").remove();
      return;
    }

    const frequencies = data.map(d => d[1]);
    const minFreq = d3.min(frequencies);
    const maxFreq = d3.max(frequencies);

    const fontSizeScale = d3.scaleLinear()
      .domain([minFreq, maxFreq])
        .range([20, 80]);

    const xScale = d3.scaleLinear()
      .domain([0, data.length - 1])
        .range([100, svgWidth - 100]);

    const texts = svg.selectAll("text")
      .data(data, d => d[0]);

    const enterTexts = texts.enter()
      .append("text")
      .attr("x", svgWidth / 2)
      .attr("y", svgHeight / 2)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle")
      .attr("fill", "black")
      .text(d => d[0])
      .style("font-size", 0)
      .style("opacity", 0);

    enterTexts.transition()
      .duration(1000)
      .style("font-size", d => `${fontSizeScale(d[1])}px`)
      .style("opacity", 1)
      .transition()
      .duration(2000)
      .attr("x", (d, i) => xScale(i));
    
    texts.transition()
      .duration(2000)
      .attr("x", (d,i)=> xScale(i))
      .style("font-size", d => `${fontSizeScale(d[1])}px`);
    
    texts.exit()
      .transition()
      .duration(1000)
      .style("font-size", 0)
      .remove();
  }

  render() {
    return (
      <div className="parent">
        <div className="child1" style={{ width: 1000 }}>
          <textarea type="text" id="input_field" style={{ height: 150, width: 1000 }} />
          <button type="submit" value="Generate Matrix" style={{ marginTop: 10, height: 40, width: 1000 }} onClick={() => {
            var input_data = document.getElementById("input_field").value
            this.setState({ wordFrequency: this.getWordFrequency(input_data) })
          }}
          > Generate WordCloud</button>
        </div>
        <div className="child2"><svg className="svg_parent"></svg></div>
      </div>
    );
  }
}

export default App;
