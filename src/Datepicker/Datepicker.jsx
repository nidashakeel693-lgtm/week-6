import { useState } from 'react'
import './Datepicker.css'

function Datepicker() {
    const [count, setCount] = useState(0)

    return (
        <>
            <div className="datepicker-container">


                <div className="top-section">
                <p>dd / mm / yyyy</p>
                </div>
                <div className="calendar">


                    <div className="main-section">
                        <span>◀</span>
                        <h3>December 2022</h3>
                        <span>▶</span>
                    </div>
                    <div className="days">
                        <div>S</div>
                        <div>M</div>
                        <div>T</div>
                        <div>W</div>
                        <div>T</div>
                        <div>F</div>
                        <div>S</div>
                    </div>

                    {/* Dates */}
                    <div className="dates">
                        <div></div>
                        <div></div>
                        <div></div>
                        <div></div>

                        <div>1</div>
                        <div>2</div>
                        <div>3</div>

                        <div>4</div>
                        <div>5</div>
                        <div>6</div>
                        <div>7</div>
                        <div>8</div>
                        <div>9</div>
                        <div>10</div>

                        <div>11</div>
                        <div>12</div>
                        <div>13</div>
                        <div>14</div>
                        <div>15</div>
                        <div>16</div>
                        <div>17</div>

                        <div>18</div>
                        <div>19</div>
                        <div>20</div>
                        <div>21</div>
                        <div>22</div>
                        <div>23</div>
                        <div>24</div>

                        <div>25</div>
                        <div>26</div>
                        <div>27</div>
                        <div>28</div>
                        <div>29</div>
                        <div>30</div>
                        <div>31</div>
                    </div>

                </div>
            </div>

        </>
    )
}

export default Datepicker