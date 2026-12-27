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
    // Vertices A through F use indices 0 through 5.
    vector<array<int,3>> edges{{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,3,8},{2,4,10},{3,4,2},{3,5,6},{4,5,3}};
    int r[6][6]={},flow=0;
    for(auto [u,v,c]:edges) r[u][v]=c;
    while(true){
        vector<int> pred(6,-1);
        pred[0]=0;
        queue<int> q;
        q.push(0);
        while(!q.empty()){
            int u=q.front();q.pop();
            for(int v=0;v<6;++v)
                if(r[u][v] && pred[v]<0){
                    pred[v]=u;
                    q.push(v);
                }
        }
        if(pred[5]<0) break;
        int b=1000000;
        for(int v=5;v;v=pred[v])
            b=min(b,r[pred[v]][v]);
        for(int v=5;v;v=pred[v]){
            r[pred[v]][v]-=b;
            r[v][pred[v]]+=b;
        }
        flow+=b;
    }
    cout<<flow;
}
