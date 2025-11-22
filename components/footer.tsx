"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

interface TimelineItem {
  year: number;
  arc: string;
  isCurrent?: boolean;
  isConfirmed?: boolean;
}

const timelineData: TimelineItem[] = [
  { year: 2019, arc: 'Tanjiro Kamado Unwavering Resolve Arc' },
  { year: 2020, arc: 'The Movie: Mugen Train' },
  { year: 2021, arc: 'Entertainment District Arc' },
  { year: 2023, arc: 'World Tour 2023 To the Swordsmith Village', isCurrent: true },
  { year: 2024, arc: 'World Tour 2024 To the Hashira Training & Hashira Training Arc' },
  { year: 2025, arc: 'Demon Slayer: Kimetsu no Yaiba Infinity Castle Trilogy', isConfirmed: true },
];

const SeriesTimelineGlobal: React.FC = () => {
  return (
    <div className="ds-timeline-container">
      <div className="ds-timeline-header">
        <span className="ds-header-symbol">◆</span>
        <h2 className="ds-header-title">THE SERIES</h2>
      </div>

      <div className="ds-timeline-wrapper">
        <ul className="ds-timeline-list">
          {timelineData.map((item, index) => (
            <li
              key={item.year}
              className={`ds-timeline-item ${item.isCurrent ? 'ds-active-item' : ''}`}
            >
              <div className="ds-year-wrapper"> 
                <span className="ds-timeline-year">{item.year}</span>
                
              </div>

              <p className="ds-timeline-arc">{item.arc}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};                
export default SeriesTimelineGlobal;