import React, { useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  select, 
  scaleOrdinal, 
  schemeTableau10, 
  forceSimulation, 
  forceManyBody, 
  forceCenter, 
  forceCollide, 
  drag 
} from 'd3';
import { RevenueData, DestinationStat } from '../types';

interface StatsChartsProps {
  revenueData: RevenueData[];
  destinationData: DestinationStat[];
}

// Recharts Component for Revenue
export const RevenueChart: React.FC<{ data: RevenueData[] }> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-[350px]">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue & Inquiries Trend</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// D3 Component for Destination Popularity (Bubble/Circle Packing Simulation)
export const DestinationBubbleChart: React.FC<{ data: DestinationStat[] }> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const width = 400;
    const height = 300;
    const svg = select(svgRef.current);
    
    svg.selectAll("*").remove(); // Clear previous render

    // Color scale
    const color = scaleOrdinal(schemeTableau10);

    // Simulation
    const simulation = forceSimulation(data as any)
      .force("charge", forceManyBody().strength(5))
      .force("center", forceCenter(width / 2, height / 2))
      .force("collision", forceCollide().radius((d: any) => (d.value * 1.5) + 5)); // Radius based on value

    const nodes = svg.selectAll("g")
      .data(data)
      .enter()
      .append("g");

    // Bubbles
    const circles = nodes.append("circle")
      .attr("r", (d) => d.value * 1.5)
      .attr("fill", (d, i) => color(i.toString()))
      .attr("opacity", 0.8)
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .call(drag<SVGCircleElement, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended)
      );

    // Labels
    nodes.append("text")
      .text((d) => d.name)
      .attr("text-anchor", "middle")
      .attr("dy", ".3em")
      .style("font-size", "10px")
      .style("font-weight", "600")
      .style("fill", "#fff")
      .style("pointer-events", "none");

    simulation.on("tick", () => {
      nodes.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: any) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    // Cleanup
    return () => {
      simulation.stop();
    };

  }, [data]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-[350px] flex flex-col items-center justify-center">
       <h3 className="text-lg font-semibold text-gray-800 mb-2 w-full text-left">Popular Destinations (D3.js)</h3>
      <svg ref={svgRef} width={400} height={300} className="overflow-visible" />
    </div>
  );
};