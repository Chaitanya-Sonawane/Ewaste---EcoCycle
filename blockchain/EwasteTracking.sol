// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract EwasteTracking {
    struct Waste {
        string id;
        string eWasteType;
        uint256 ecoPoints;
        string status;
        string location;
    }

    mapping(string => Waste) public wastes;

    event WasteUpdated(string id, string status);

    function registerWaste(string memory _id, string memory _eWasteType, uint256 _ecoPoints, string memory _status, string memory _location) public {
        wastes[_id] = Waste(_id, _eWasteType, _ecoPoints, _status, _location);
        emit WasteUpdated(_id, _status);
    }

    function updateStatus(string memory _id, string memory _status) public {
        wastes[_id].status = _status;
        emit WasteUpdated(_id, _status);
    }

    function getWaste(string memory _id) public view returns (string memory, string memory, uint256, string memory) {
        Waste memory waste = wastes[_id];
        return (waste.eWasteType, waste.status, waste.ecoPoints, waste.location);
    }
}
