#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    struct Node { map<char,int> next; bool end=false; };
    vector<Node> trie(1);
    for(string word:{"CAR","CAT","CAN","DOG"}){
        int u=0;
        for(char c:word){
            if(!trie[u].next.count(c)){
                trie[u].next[c]=trie.size();
                trie.emplace_back();
            }
            u=trie[u].next[c];
        }
        trie[u].end=true;
    }
    cout << trie.size();
}
