"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as d3 from "d3";

type Point = {
  date: Date;
  value: number;
};

const generateMockData = (days = 14): Point[] => {
  const data: Point[] = [];

  for (let i = days - 1; i >= 0; i -= 1) {
    data.push({
      date: d3.timeDay.offset(new Date(), -i),
      value: Math.round(3000 + Math.random() * 7000),
    });
  }

  return data;
};

const D3Chart: React.FC = () => {
  const [days, setDays] = useState<number>(14);
  const data = useMemo(() => generateMockData(days), [days]);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 720;
    const height = 220;
    const margin = { top: 10, right: 20, bottom: 30, left: 40 };

    const xScale = d3
      .scaleTime()
      .domain(d3.extent(data, (d) => d.date) as [Date, Date])
      .range([margin.left, width - margin.right]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.value)!])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const lineGenerator = d3
      .line<Point>()
      .x((d) => xScale(d.date))
      .y((d) => yScale(d.value))
      .curve(d3.curveMonotoneX);

    svg
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("role", "img")
      .attr("aria-label", "Steps over time");

    // Axes
    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(
        d3.axisBottom(xScale)
          .ticks(6)
          .tickFormat((d) => {
            if (d instanceof Date) return d3.timeFormat('%b %d')(d);
            return d.toString();
          }),
      );

    svg
      .append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(yScale).ticks(4));

    // Line
    svg
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "currentColor")
      .attr("stroke-width", 2)
      .attr("d", lineGenerator);

    // Tooltip setup
    const tooltip = d3
      .select("body")
      .append("div")
      .attr("class", "pc-tooltip")
      .style("position", "absolute")
      .style("pointer-events", "none")
      .style("display", "none")
      .style("padding", "6px")
      .style("background", "white")
      .style("border", "1px solid #ccc");

    const focusGroup = svg.append("g").style("display", "none");
    focusGroup.append("circle").attr("r", 4).attr("fill", "currentColor");

    const handleMouseMove = (event: MouseEvent) => {
      const [mouseX] = d3.pointer(event);
      const hoveredDate = xScale.invert(mouseX);
      const bisector = d3.bisector((d: Point) => d.date).left;
      const index = bisector(data, hoveredDate as Date);
      const previous = data[index - 1];
      const next = data[index];
      const closest =
        !previous ||
        (next && +next.date - +hoveredDate < +hoveredDate - +previous.date)
          ? next
          : previous;

      if (!closest) return;

      focusGroup
        .style("display", null)
        .attr(
          "transform",
          `translate(${xScale(closest.date)}, ${yScale(closest.value)})`
        );

      tooltip
        .style("display", null)
        .style("left", `${event.pageX + 12}px`)
        .style("top", `${event.pageY - 28}px`).html(`
          <strong>${d3.timeFormat("%b %d")(closest.date)}</strong>
          <div>${closest.value} steps</div>
        `);
    };

    const handleMouseOut = () => {
      focusGroup.style("display", "none");
      tooltip.style("display", "none");
    };

    // Overlay for interactions
    svg
      .append("rect")
      .attr("width", width - margin.left - margin.right)
      .attr("height", height - margin.top - margin.bottom)
      .attr("x", margin.left)
      .attr("y", margin.top)
      .style("fill", "transparent")
      .on("mousemove", handleMouseMove)
      .on("mouseout", handleMouseOut);

    return () => {
      tooltip.remove();
    };
  }, [data]);

  const handleChangeDays = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setDays(Number(event.target.value));
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <label htmlFor="range-select" className="text-sm">
          Range
        </label>
        <select
          id="range-select"
          value={days}
          onChange={handleChangeDays}
          className="rounded border px-2 py-1 text-sm"
        >
          <option value={7}>7 days</option>
          <option value={14}>14 days</option>
          <option value={30}>30 days</option>
        </select>
      </div>
      <svg ref={svgRef} className="w-full" />
    </div>
  );
};

export default D3Chart;
