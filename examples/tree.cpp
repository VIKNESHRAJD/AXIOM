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
    vector<int> a{6,3,8,2,5,7,9};
    struct Node { int key, left=-1, right=-1; };
    vector<Node> tree;
    for(int x:a){
        int i=0;
        while(i<int(tree.size()) && tree[i].key!=x){
            int &child=x<tree[i].key ?
                tree[i].left : tree[i].right;
            if(child<0) child=tree.size();
            i=child;
        }
        if(i==int(tree.size())) tree.push_back({x});
    }
    function<void(int)> visit=[&](int i){
        if(i<0) return;
        visit(tree[i].left);
        cout << tree[i].key << ' ';
        visit(tree[i].right);
    };
    visit(0);
}
