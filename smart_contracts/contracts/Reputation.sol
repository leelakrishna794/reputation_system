// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Reputation {
    mapping(address => uint256) public reputationScores;

    event ReputationUpdated(address indexed user, uint256 newScore);

    function updateReputation(address _user, uint256 _newScore) public {
        // Access control needed here (only admin/AI oracle)
        reputationScores[_user] = _newScore;
        emit ReputationUpdated(_user, _newScore);
    }

    function getReputation(address _user) public view returns (uint256) {
        return reputationScores[_user];
    }
}
