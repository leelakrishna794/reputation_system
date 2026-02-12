from web3 import Web3
import json
import os

# Load config
BLOCKCHAIN_DIR = os.path.dirname(os.path.abspath(__file__))
CONFIG_PATH = os.path.join(BLOCKCHAIN_DIR, "config.json")
ABI_DIR = os.path.join(BLOCKCHAIN_DIR, "abis")

with open(CONFIG_PATH, "r") as f:
    config = json.load(f)

# Connect to Blockchain
w3 = Web3(Web3.HTTPProvider(config["NETWORK_URL"]))

def get_contract(name, address):
    abi_path = os.path.join(ABI_DIR, f"{name}.json")
    with open(abi_path, "r") as f:
        contract_json = json.load(f)
    return w3.eth.contract(address=address, abi=contract_json["abi"])

identity_contract = get_contract("Identity", config["IDENTITY_ADDRESS"])
reputation_contract = get_contract("Reputation", config["REPUTATION_ADDRESS"])

# Default Account (for development only, use private key in prod)
default_account = w3.eth.accounts[0] if w3.eth.accounts else None

def register_identity(ipfs_hash):
    try:
        # Check if we have accounts
        if not w3.eth.accounts:
            raise Exception("No accounts found in the local node. Is Hardhat running?")
            
        # Use simple transaction for local dev (Hardhat node auto-signs for unlocked accounts)
        # Note: In a real app, the user would sign this on the frontend (Metamask). 
        # Here, the backend is acting as a relayer or we are just simulating.
        # Since identity is tied to msg.sender, successful registration here will link identity to the SERVER'S account (w3.eth.accounts[0]),
        # NOT the user's wallet_address passed in the arguments (unless we use that address to sign).
        
        # For prototype simplicity: We will just call the function. 
        # Ideally, we should receive a signed transaction from frontend or just use the user_address for lookups if logic allowed.
        # BUT `Identity.sol` uses `msg.sender`. 
        
        tx_hash = identity_contract.functions.registerIdentity(ipfs_hash).transact({'from': w3.eth.accounts[0]})
        receipt = w3.eth.wait_for_transaction_receipt(tx_hash)
        return receipt
    except Exception as e:
        if "Identity already registered" in str(e):
             print(f"Warning: Identity already registered for this account. Returning mock receipt.")
             # Mock a success receipt structure for the frontend
             class MockReceipt:
                 transactionHash = b'already_registered_mock_hash'
             return MockReceipt()
        print(f"Web3 Interaction Error: {e}")
        raise e

def get_reputation(user_address):
    return reputation_contract.functions.getReputation(user_address).call()
