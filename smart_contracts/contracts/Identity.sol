// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Identity {
    struct UserIdentity {
        string identityHash; // IPFS hash of encrypted biometric data
        bool isVerified;
        uint256 registeredAt;
    }

    mapping(address => UserIdentity) public identities;

    event IdentityRegistered(address indexed user, string identityHash);
    event IdentityVerified(address indexed user);

    function registerIdentity(string memory _identityHash) public {
        require(bytes(identities[msg.sender].identityHash).length == 0, "Identity already registered");
        
        identities[msg.sender] = UserIdentity({
            identityHash: _identityHash,
            isVerified: false,
            registeredAt: block.timestamp
        });

        emit IdentityRegistered(msg.sender, _identityHash);
    }

    function verifyIdentity(address _user) public {
        // In a real system, this would be restricted to an oracle or admin
        // For now, anyone can verify (or maybe only the user themselves for demo)
        require(bytes(identities[_user].identityHash).length > 0, "Identity not found");
        identities[_user].isVerified = true;
        emit IdentityVerified(_user);
    }

    function getIdentity(address _user) public view returns (string memory, bool, uint256) {
        UserIdentity memory id = identities[_user];
        return (id.identityHash, id.isVerified, id.registeredAt);
    }
}
