
from app.blockchain.interaction import register_identity, w3

print(f"Connected to Blockchain: {w3.is_connected()}")
print(f"Accounts: {w3.eth.accounts}")

try:
    print("Attempting to register identity...")
    receipt = register_identity("0x1234567890123456789012345678901234567890", "test_ipfs_hash")
    print(f"Success! Tx Hash: {receipt.transactionHash.hex()}")
except Exception as e:
    print(f"Failed: {e}")
