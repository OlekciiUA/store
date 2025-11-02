import React from "react";

const CompareObjectsTable = ({ oldObj, newObj }) => {
    const allKeys = Array.from(
        new Set([...Object.keys(oldObj || {}), ...Object.keys(newObj || {})])
    );

    const getChanged = (key) => {
        const oldValue = oldObj?.[key];
        const newValue = newObj?.[key];
        return JSON.stringify(oldValue) !== JSON.stringify(newValue);
    };

    return (
        <div style={{ display: "flex", gap: "40px", marginTop: "20px", flexWrap: "wrap" }}>
            {/* Старая таблица */}
            <div style={{ flex: 1, minWidth: "300px" }}>
                <h3>🧾 Старые данные</h3>
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        border: "1px solid #ccc",
                    }}
                >
                    <thead>
                        <tr style={{ backgroundColor: "#f2f2f2" }}>
                            <th style={thStyle}>Ключ</th>
                            <th style={thStyle}>Значение</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allKeys.map((key) => {
                            const changed = getChanged(key);
                            return (
                                <tr
                                    key={key}
                                    style={{
                                        backgroundColor: changed ? "#ffe6e6" : "transparent",
                                    }}
                                >
                                    <td style={tdStyle}>{key}</td>
                                    <td style={tdStyle}>{String(oldObj?.[key] ?? "—")}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Новая таблица */}
            <div style={{ flex: 1, minWidth: "300px" }}>
                <h3>🆕 Новые данные</h3>
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        border: "1px solid #ccc",
                    }}
                >
                    <thead>
                        <tr style={{ backgroundColor: "#f2f2f2" }}>
                            <th style={thStyle}>Ключ</th>
                            <th style={thStyle}>Значение</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allKeys.map((key) => {
                            const changed = getChanged(key);
                            return (
                                <tr
                                    key={key}
                                    style={{
                                        backgroundColor: changed ? "#e6ffe6" : "transparent",
                                    }}
                                >
                                    <td style={tdStyle}>{key}</td>
                                    <td style={tdStyle}>{String(newObj?.[key] ?? "—")}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const thStyle = {
    border: "1px solid #ccc",
    padding: "8px",
    textAlign: "left",
};

const tdStyle = {
    border: "1px solid #ccc",
    padding: "8px",
};

export default CompareObjectsTable;
