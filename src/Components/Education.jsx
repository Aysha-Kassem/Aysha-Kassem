"use client";

// Flowbite timeline
import { Timeline } from "flowbite-react";
import Image from "next/image";

// IMG
import HTML from "../assets/imgs/HTMLCSS.jpg";
import Javascript from "../assets/imgs/Javascript.jpg";
import Bootstrap from "../assets/imgs/Bootstrap.jpg";
import ReactJS from "../assets/imgs/ReactJS.jpg";
import WebMaster from "../assets/imgs/web Masster.jpg";

export default function Education() {
  return (
    <div className="grid gap-5 max-w-md">
      <h3 className="font-bold text-2xl text-zinc-900 dark:text-zinc-200">
        Education and Experience. <hr />
      </h3>
      <Timeline>
        <Timeline.Item>
          <Timeline.Point />
          <Timeline.Content>
            <Timeline.Time>Present 2020</Timeline.Time>
            <Timeline.Title>University</Timeline.Title>
            <Timeline.Body>
              Copmuter Engneering at Pharos University in Alexandria (PUA), and
              The Royal Institute of Technology in Sweden (KTH).
            </Timeline.Body>
          </Timeline.Content>
        </Timeline.Item>
        <Timeline.Item>
          <Timeline.Point />
          <Timeline.Content>
            <Timeline.Time>September 2023 - January 2024</Timeline.Time>
            <Timeline.Title>Course FrontEnd</Timeline.Title>
            <Timeline.Body className="space-y-1">
              <div className="flex justify-between items-center gap-14">
                <h6>
                  - September 2023 <br /> Successfully completed course HTML and
                  CSS.
                </h6>
                <Image
                  src={HTML}
                  alt="HTML and CSS"
                  width={64}
                  height={64}
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div className="flex justify-between items-center gap-14">
                <h6>
                  - October 2023 <br /> Successfully completed course Javascript.
                </h6>
                <Image
                  src={Javascript}
                  alt="Javascript"
                  width={64}
                  height={64}
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div className="flex justify-between items-center gap-14">
                <h6>
                  - November 2023 <br /> Successfully completed course Bootstrap.
                </h6>
                <Image
                  src={Bootstrap}
                  alt="Bootstrap"
                  width={64}
                  height={64}
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div className="flex gap-20">
                <h6>
                  - January 2024 <br /> Successfully completed course ReactJS.
                </h6>
                <Image
                  src={ReactJS}
                  alt="ReactJS"
                  width={64}
                  height={64}
                  className="w-10 h-10 object-contain"
                />
              </div>
            </Timeline.Body>
          </Timeline.Content>
        </Timeline.Item>
        <Timeline.Item>
          <Timeline.Point />
          <Timeline.Content>
            <div className="flex justify-between items-center gap-14">
              <div>
                <Timeline.Time>July 2024 - August 2024</Timeline.Time>
                <Timeline.Title>Internship</Timeline.Title>
                <Timeline.Body>
                  <h6>Internship with Web Master</h6>
                </Timeline.Body>
              </div>
              <Image
                src={WebMaster}
                alt="Internship"
                width={64}
                height={64}
                className="w-10 h-10 object-contain"
              />
            </div>
          </Timeline.Content>
        </Timeline.Item>
      </Timeline>
    </div>
  );
}
