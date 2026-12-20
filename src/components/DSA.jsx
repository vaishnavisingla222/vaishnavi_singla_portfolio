
import React from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import "./DSA.css";

function DSA() {
  return (
    <section className="dsa-section" id="dsa">
      <div className="dsa-container">

        <div className="dsa-heading">
          <span className="dsa-tag">PROBLEM SOLVING</span>
          <h2>DSA & <span>Competitive Coding</span></h2>
          <p>
            Strengthening problem-solving skills through consistent
            practice, algorithmic thinking and coding challenges.
          </p>
        </div>

        <div className="dsa-content">
          <div className="dsa-stat">
            <Code2 size={32} />
            <h3>500+</h3>
            <p>Problems Solved</p>
            <span>Across coding platforms</span>
          </div>

          <div className="dsa-details">
            <h3>Building strong problem-solving skills</h3>
            <p>
              Practicing Data Structures and Algorithms using Java,
              with a focus on writing efficient solutions and
              improving logical thinking.
            </p>

            <div className="dsa-topics">
              <span>Arrays</span>
              <span>Strings</span>
              <span>HashMaps</span>
              <span>Two Pointers</span>
              <span>Sliding Window</span>
              <span>Binary Search</span>
              <span>Recursion</span>
            </div>

            <div className="dsa-links">
              <a
                href="https://leetcode.com/u/Vaishnavi_Singla/"
                target="_blank"
                rel="noreferrer"
              >
                LeetCode <ArrowUpRight size={16} />
              </a>

              <a
                href="https://www.geeksforgeeks.org/user/singla222/"
                target="_blank"
                rel="noreferrer"
              >
                GeeksforGeeks <ArrowUpRight size={16} />
              </a>

              <a
                href="https://www.codechef.com/users/singla222"
                target="_blank"
                rel="noreferrer"
              >
                CodeChef <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default DSA;
